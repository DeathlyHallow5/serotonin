import { t } from '@shared/i18n'
import { REPO_URL } from '@shared/links'
import type { UpdateState } from '@shared/types'
import { createHash } from 'node:crypto'
import { createWriteStream, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { ProviderError, toAppError } from './providers/errors'
import type { FetchFn } from './providers/adapter'

const REPO = new URL(REPO_URL).pathname.slice(1)
export const LATEST_URL = `https://api.github.com/repos/${REPO}/releases/latest`
const ASSET = 'Serotonin-Setup.exe'
const DAY = 86_400_000
// The installer is about 130 MB; far more than that is not my installer.
const MAX_BYTES = 600 * 1024 * 1024

export interface Release {
  version: string
  url: string
  asset: { url: string; size: number; sha256: string } | null
}

/** Compares dotted numbers; anything else is not a version and never counts as newer. */
export function isNewer(candidate: string, current: string): boolean {
  const nums = (v: string) => (/^\d+(\.\d+){0,3}$/.test(v) ? v.split('.').map(Number) : null)
  const a = nums(candidate)
  const b = nums(current)
  if (!a || !b) return false
  for (let i = 0; i < Math.max(a.length, b.length); i++) if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) > (b[i] ?? 0)
  return false
}

/** Only a release of this repository counts, and only an installer whose checksum GitHub has published. */
export function parseRelease(raw: unknown): Release | null {
  const r = (raw ?? {}) as { tag_name?: unknown; draft?: unknown; prerelease?: unknown; assets?: unknown }
  const version = typeof r.tag_name === 'string' ? r.tag_name.replace(/^v/, '') : ''
  if (!/^\d+(\.\d+){1,3}$/.test(version) || r.draft === true || r.prerelease === true) return null
  const found = (Array.isArray(r.assets) ? r.assets : []).find((a: { name?: unknown }) => a?.name === ASSET) as
    { browser_download_url?: unknown; size?: unknown; digest?: unknown } | undefined
  const url = String(found?.browser_download_url ?? '')
  const sha = /^sha256:([0-9a-f]{64})$/.exec(String(found?.digest ?? ''))?.[1]
  const size = Number(found?.size)
  const ok = !!sha && url.startsWith(`${REPO_URL}/releases/download/`) && size > 0 && size < MAX_BYTES
  return { version, url: `${REPO_URL}/releases/tag/v${version}`, asset: ok ? { url, size, sha256: sha } : null }
}

/** My own errors already speak to the user; the rest get the wording of a network error. */
function words(e: unknown): string {
  if (e instanceof ProviderError) return e.appError.message
  const err = toAppError(e)
  if (e instanceof Error && e.name === 'TimeoutError') return t('Нет ответа от GitHub')
  return err.code === 'unknown' ? (err.detail ?? err.message) : err.message
}

export interface UpdaterDeps {
  fetch: FetchFn
  /** Where the installer is kept until it runs. */
  dir: string
  current: string
  platform: NodeJS.Platform
  now(): number
  set(s: UpdateState): void
  log(kind: string, data: unknown): void
}

/** Asks GitHub for the latest release, and downloads and starts its installer only when the user says so. */
export class Updater {
  private release: Release | null = null
  private busy = false
  private file: string | null = null

  constructor(private d: UpdaterDeps) {
    this.clean()
  }

  /** The quiet check after the start: at most once a day, and a failure stays in the log. */
  async daily(checkedAt: number): Promise<boolean> {
    if (Math.abs(this.d.now() - checkedAt) < DAY) return false
    return this.check(true)
  }

  async check(quiet = false): Promise<boolean> {
    if (this.busy) return false
    this.busy = true
    if (!quiet) this.d.set({ state: 'checking' })
    try {
      const res = await this.d.fetch(LATEST_URL, {
        headers: { accept: 'application/vnd.github+json', 'user-agent': 'Serotonin' },
        signal: AbortSignal.timeout(15_000)
      })
      if (!res.ok) throw new Error(t('GitHub ответил ошибкой {status}', { status: res.status }))
      const found = parseRelease(await res.json())
      this.release = found && isNewer(found.version, this.d.current) ? found : null
      this.d.set(this.release ? this.available(this.release) : { state: 'none' })
      return true
    } catch (e) {
      const message = words(e)
      this.d.log('update_check', { message })
      this.d.set(quiet ? { state: 'idle' } : { state: 'error', message })
      return false
    } finally {
      this.busy = false
    }
  }

  private available(r: Release): UpdateState {
    return { state: 'available', version: r.version, url: r.url, canInstall: this.d.platform === 'win32' && !!r.asset }
  }

  async download(): Promise<void> {
    const r = this.release
    if (this.busy || !r?.asset || this.d.platform !== 'win32') return
    this.busy = true
    const part = join(this.d.dir, `Serotonin-Setup-${r.version}.exe.part`)
    const total = r.asset.size
    try {
      mkdirSync(this.d.dir, { recursive: true })
      this.d.set({ state: 'downloading', version: r.version, received: 0, total })
      const res = await this.d.fetch(r.asset.url, { redirect: 'follow' })
      if (!res.ok || !res.body) throw new Error(t('Загрузка не удалась: HTTP {status}', { status: res.status }))
      const hash = createHash('sha256')
      const out = createWriteStream(part)
      const failed = new Promise<never>((_, reject) => out.once('error', reject))
      failed.catch(() => {})
      let received = 0
      let shown = 0
      try {
        const reader = res.body.getReader()
        for (;;) {
          const { value, done } = await reader.read()
          if (done) break
          received += value.length
          if (received > total) throw new Error(t('Файл обновления не прошёл проверку и удалён'))
          hash.update(value)
          if (!out.write(value)) await Promise.race([new Promise<void>((ok) => out.once('drain', ok)), failed])
          if (this.d.now() - shown > 250) {
            shown = this.d.now()
            this.d.set({ state: 'downloading', version: r.version, received, total })
          }
        }
      } catch (e) {
        await new Promise<void>((ok) => out.once('close', ok).destroy())
        throw e
      }
      await Promise.race([new Promise<void>((ok) => out.end(() => ok())), failed])
      if (received !== total || hash.digest('hex') !== r.asset.sha256) throw new Error(t('Файл обновления не прошёл проверку и удалён'))
      this.file = part.slice(0, -'.part'.length)
      renameSync(part, this.file)
      this.d.set({ state: 'ready', version: r.version })
    } catch (e) {
      rmSync(part, { force: true })
      const message = words(e)
      this.d.log('update_download', { message })
      this.d.set({ state: 'error', message, version: r.version })
    } finally {
      this.busy = false
    }
  }

  /** The installer to run. I check it once more: it lay in a folder that other programs can write to. */
  installer(): string {
    const want = this.release?.asset?.sha256
    if (this.file && want && existsSync(this.file) && createHash('sha256').update(readFileSync(this.file)).digest('hex') === want) return this.file
    this.clean()
    this.d.set(this.release ? this.available(this.release) : { state: 'idle' })
    throw new Error(t('Файл обновления не прошёл проверку и удалён'))
  }

  /** Installers of earlier updates have done their work. */
  private clean(): void {
    this.file = null
    try {
      for (const f of readdirSync(this.d.dir)) if (/^Serotonin-Setup-[\d.]+\.exe(\.part)?$/.test(f)) rmSync(join(this.d.dir, f), { force: true })
    } catch {
      // No folder yet, or the installer is still running; the next start tries again.
    }
  }
}
