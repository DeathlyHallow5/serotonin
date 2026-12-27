import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { REPO_URL } from '@shared/links'
import type { UpdateState } from '@shared/types'
import { isNewer, LATEST_URL, parseRelease, Updater } from '../src/main/updater'

const FILE = Buffer.from('MZ installer')
const sha = (b: Buffer) => createHash('sha256').update(b).digest('hex')
const release = (o: Record<string, unknown> = {}, asset: Record<string, unknown> = {}) => ({
  tag_name: 'v0.8.0',
  draft: false,
  prerelease: false,
  assets: [
    {
      name: 'Serotonin-Setup.exe',
      browser_download_url: `${REPO_URL}/releases/download/v0.8.0/Serotonin-Setup.exe`,
      size: FILE.length,
      digest: `sha256:${sha(FILE)}`,
      ...asset
    }
  ],
  ...o
})

function setup(o: { release?: unknown; file?: Buffer; status?: number; platform?: NodeJS.Platform; dir?: string } = {}) {
  const dir = o.dir ?? join(mkdtempSync(join(tmpdir(), 'km-upd-')), 'updates')
  const urls: string[] = []
  const states: UpdateState[] = []
  const u = new Updater({
    fetch: (async (url: string) => {
      urls.push(url)
      return url === LATEST_URL
        ? new Response(JSON.stringify(o.release ?? release()), { status: o.status ?? 200 })
        : new Response(new Uint8Array(o.file ?? FILE))
    }) as never,
    dir,
    current: '0.7.0',
    platform: o.platform ?? 'win32',
    now: Date.now,
    set: (s) => states.push(s),
    log: () => {}
  })
  return { u, dir, urls, states, last: () => states[states.length - 1] }
}

describe('versions', () => {
  it('are compared as numbers', () => {
    expect(isNewer('0.10.0', '0.9.9')).toBe(true)
    expect(isNewer('1.0', '1.0.0')).toBe(false)
    expect(isNewer('0.7.0', '0.7.1')).toBe(false)
    expect(isNewer('0.8.0-beta', '0.7.0')).toBe(false)
  })

  it('come only from a finished release of this repository', () => {
    expect(parseRelease(release())).toMatchObject({ version: '0.8.0', asset: { size: FILE.length } })
    expect(parseRelease(release({ draft: true }))).toBeNull()
    expect(parseRelease(release({ prerelease: true }))).toBeNull()
    expect(parseRelease(release({ tag_name: '../../x' }))).toBeNull()
    expect(parseRelease(null)).toBeNull()
    // An installer from elsewhere or without a checksum is not offered; the release page still is.
    expect(parseRelease(release({}, { browser_download_url: 'https://evil.example/Serotonin-Setup.exe' }))?.asset).toBeNull()
    expect(parseRelease(release({}, { browser_download_url: `${REPO_URL}.evil/releases/download/x` }))?.asset).toBeNull()
    expect(parseRelease(release({}, { digest: null }))?.asset).toBeNull()
  })
})

describe('update', () => {
  it('is found, downloaded on demand, verified and handed over', async () => {
    const x = setup()
    await x.u.check()
    expect(x.last()).toMatchObject({ state: 'available', version: '0.8.0', canInstall: true })
    expect(x.urls).toEqual([LATEST_URL])
    await x.u.download()
    expect(x.last()).toEqual({ state: 'ready', version: '0.8.0' })
    expect(readdirSync(x.dir)).toEqual(['Serotonin-Setup-0.8.0.exe'])
    expect(x.u.installer()).toBe(join(x.dir, 'Serotonin-Setup-0.8.0.exe'))
  })

  it.each([Buffer.from('MZ inst4ller'), Buffer.from('MZ installer and more'), Buffer.from('MZ')])(
    'drops a file that is not the published one',
    async (file) => {
      const x = setup({ file })
      await x.u.check()
      await x.u.download()
      expect(x.last()).toMatchObject({ state: 'error', version: '0.8.0' })
      expect(readdirSync(x.dir)).toEqual([])
      expect(() => x.u.installer()).toThrow()
    }
  )

  it('checks the file again right before it runs', async () => {
    const x = setup()
    await x.u.check()
    await x.u.download()
    writeFileSync(join(x.dir, 'Serotonin-Setup-0.8.0.exe'), 'something else')
    expect(() => x.u.installer()).toThrow()
    expect(existsSync(join(x.dir, 'Serotonin-Setup-0.8.0.exe'))).toBe(false)
  })

  it('stays quiet at most once a day, and says an error only when the user asked', async () => {
    const x = setup({ status: 500 })
    expect(await x.u.daily(Date.now() - 1000)).toBe(false)
    expect(x.urls).toHaveLength(0)
    expect(await x.u.daily(0)).toBe(false)
    expect(x.last()).toEqual({ state: 'idle' })
    await x.u.check()
    expect(x.last()).toMatchObject({ state: 'error', message: expect.stringContaining('500') })
  })

  it('offers no installer for the same version or another system', async () => {
    const same = setup({ release: release({ tag_name: 'v0.7.0' }) })
    await same.u.check()
    expect(same.last()).toEqual({ state: 'none' })
    const mac = setup({ platform: 'darwin' })
    await mac.u.check()
    expect(mac.last()).toMatchObject({ state: 'available', canInstall: false })
    await mac.u.download()
    expect(mac.urls).toHaveLength(1)
  })

  it('removes installers of earlier updates and nothing else', () => {
    const dir = join(mkdtempSync(join(tmpdir(), 'km-upd-')), 'updates')
    mkdirSync(dir)
    for (const f of ['Serotonin-Setup-0.7.0.exe', 'Serotonin-Setup-0.6.0.exe.part', 'notes.txt']) writeFileSync(join(dir, f), 'x')
    setup({ dir })
    expect(readdirSync(dir)).toEqual(['notes.txt'])
  })
})
