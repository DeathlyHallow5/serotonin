import { t } from '@shared/i18n'
import type { CheckResult } from '@shared/types'
import { ListChecks } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { api } from '../lib/api'
import { sample } from '../lib/audio'
import type { Ctx } from './App'
import { Meter } from './ui'

const LISTEN_MS = 4000
// Room noise of a working microphone is above the first line; speech is above the second.
const DEAD = 0.0002
const QUIET = 0.01

type Id = 'mic' | 'system' | 'asr' | 'model'
type Row = CheckResult | 'wait'

/** Silence from the computer itself proves nothing, so I play a soft tone and look whether it comes back. */
async function tone(ms: number): Promise<void> {
  const ctx = new AudioContext()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.frequency.value = 520
  gain.gain.setValueAtTime(0, ctx.currentTime)
  gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.05)
  gain.gain.setValueAtTime(0.06, ctx.currentTime + ms / 1000 - 0.1)
  gain.gain.linearRampToValueAtTime(0, ctx.currentTime + ms / 1000)
  osc.connect(gain).connect(ctx.destination)
  osc.start()
  await new Promise((r) => setTimeout(r, ms + 50))
  await ctx.close()
}

const failed = (e: unknown): CheckResult => ({ ok: false, detail: t((e as Error).message) })

export function QuickCheck({ ctx, busy }: { ctx: Ctx; busy: boolean }) {
  const [rows, setRows] = useState<Record<Id, Row> | null>(null)
  const [level, setLevel] = useState(0)
  const [listening, setListening] = useState(false)
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  const s = ctx.settings
  const running = !!rows && Object.values(rows).includes('wait')

  const run = async () => {
    const put = (id: Id, r: CheckResult) => alive.current && setRows((cur) => cur && { ...cur, [id]: r })
    setRows({ mic: 'wait', system: 'wait', asr: 'wait', model: 'wait' })
    const off: CheckResult = { ok: null, detail: t('Выключен в настройках') }

    const system = async () => {
      if (!s.audio.captureSystem || !s.consent.system) return put('system', off)
      try {
        const heard = sample('remote', s.audio.systemDeviceId, 1800, () => {})
        // The capture needs a moment to open before there is anything to hear.
        await new Promise((r) => setTimeout(r, 700))
        await tone(700)
        const { peak } = await heard
        put(
          'system',
          peak > DEAD
            ? { ok: true, detail: t('Звук компьютера слышен') }
            : { ok: null, detail: t('Захват работает, но тестовый сигнал не пришёл. Проверьте громкость и устройство вывода.') }
        )
      } catch (e) {
        put('system', failed(e))
      }
    }

    const mic = async (): Promise<Int16Array | null> => {
      if (!s.audio.captureMic || !s.consent.mic) {
        put('mic', off)
        return null
      }
      try {
        setListening(true)
        const { pcm, peak } = await sample('user', s.audio.micDeviceId, LISTEN_MS, (v) => alive.current && setLevel(v))
        put(
          'mic',
          peak < DEAD
            ? { ok: false, detail: t('Микрофон молчит. Проверьте, не выключен ли он кнопкой или в Windows.') }
            : peak < QUIET
              ? { ok: null, detail: t('Микрофон работает, но речи почти не слышно. Скажите что-нибудь погромче.') }
              : { ok: true, detail: t('Вас слышно') }
        )
        return peak < QUIET ? null : pcm
      } catch (e) {
        put('mic', failed(e))
        return null
      } finally {
        if (alive.current) setListening(false)
      }
    }

    // The tone goes first, otherwise the microphone would record it instead of the user.
    const model = api.check.model().then(
      (r) => put('model', r),
      (e) => put('model', failed(e))
    )
    await system()
    if (!alive.current) return
    const pcm = await mic()
    if (!alive.current) return
    await api.check.asr(pcm ? (pcm.buffer as ArrayBuffer) : null).then(
      (r) => put('asr', r),
      (e) => put('asr', failed(e))
    )
    await model
  }

  const names: [Id, string, string][] = [
    ['system', t('Звук собеседника'), 'audio'],
    ['mic', t('Микрофон'), 'audio'],
    ['asr', t('Распознавание'), 'audio'],
    ['model', t('Модель ответов'), 'providers']
  ]
  const results = rows && !running ? (Object.values(rows) as CheckResult[]) : null

  return (
    <div className="quick">
      <div className="row wrap">
        <button className="btn" disabled={busy || running} onClick={() => void run()}>
          <ListChecks size={16} aria-hidden="true" />
          {running ? t('Проверяю…') : t('Проверить перед звонком')}
        </button>
        <span className="small muted grow" role="status">
          {listening
            ? t('Скажите пару слов, я слушаю…')
            : results
              ? results.every((r) => r.ok)
                ? t('Всё готово к звонку.')
                : results.some((r) => r.ok === false)
                  ? t('Есть что исправить до звонка.')
                  : t('Работает, но есть замечания.')
              : t('Около 10 секунд: тихий сигнал, пара ваших слов и один короткий запрос к модели.')}
        </span>
      </div>
      {listening && <Meter value={level} />}
      {rows && (
        <div className="quick-rows">
          {names.map(([id, name, tab]) => {
            const r = rows[id]
            return (
              <div key={id} className="quick-row">
                <span className={`dot ${r === 'wait' ? 'busy' : r.ok === true ? 'ok' : r.ok === false ? 'error' : 'warn'}`} />
                <b>{name}</b>
                <span className="muted">{r === 'wait' ? '…' : r.detail}</span>
                {r !== 'wait' && r.ok !== true && (
                  <button className="btn sm" onClick={() => ctx.go('settings', tab)}>
                    {t('Настроить')}
                  </button>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
