import { AudioLines, Download, Dumbbell, CircleQuestionMark, FileUser, History as HistoryIcon, House, OctagonX, Settings2, type LucideIcon } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Settings } from '@shared/types'
import { api, km, type InitialState } from '../lib/api'
import { CaptureController } from '../lib/audio'
import { useAsrFeed, useSettingsFeed, useSnapshot } from '../lib/hooks'
import { setLang, t } from '@shared/i18n'
import { History } from './History'
import { Home } from './Home'
import { Live } from './Live'
import { Onboarding } from './Onboarding'
import { ProfilePage } from './ProfilePage'
import { Tour } from './Tour'
import { MockRun } from './Mock'
import { Train } from './Train'
import { SettingsPage } from './settings/SettingsPage'

export type Page = 'home' | 'train' | 'live' | 'history' | 'profile' | 'settings'

export interface Ctx {
  init: InitialState
  settings: Settings
  patch: (p: Parameters<typeof api.patchSettings>[0]) => Promise<void>
  go: (p: Page, sub?: string) => void
}

export function App() {
  const [init, setInit] = useState<InitialState | null>(null)
  const [page, setPage] = useState<Page>('home')
  const [sub, setSub] = useState<string | undefined>()
  const [askedTour, setAskedTour] = useState(false)
  const snap = useSnapshot(init?.snapshot ?? null)
  const [settings, setSettings] = useSettingsFeed(init?.settings ?? null)
  const asr = useAsrFeed(init?.asr ?? null)
  const capture = useRef(new CaptureController())
  const settingsRef = useRef<Settings | null>(null)
  settingsRef.current = settings

  useEffect(() => {
    void api.state().then((s) => {
      setInit(s)
      setSettings(s.settings)
    })
  }, [setSettings])

  useEffect(() => {
    if (!settings) return
    document.documentElement.dataset.theme = settings.overlay.theme === 'light' ? 'light' : 'dark'
  }, [settings])

  useEffect(
    () =>
      km.onCapture((m) => {
        const st = settingsRef.current
        if (!st) return
        if (m.action === 'start') {
          void capture.current.start({
            sessionId: m.sessionId,
            micDeviceId: st.audio.micDeviceId,
            systemDeviceId: st.audio.systemDeviceId,
            captureMic: st.audio.captureMic && st.consent.mic,
            captureSystem: !m.micOnly && st.audio.captureSystem && st.consent.system,
            micOnly: m.micOnly,
            endOfSpeech: st.audio.endOfSpeech
          })
          setPage('live')
        } else if (m.action === 'stop') void capture.current.stop()
        else if (m.action === 'cut') void capture.current.cut(m.sources, m.when).then((cut) => km.sendAudioCut(m.id, cut))
        else if (m.action === 'pause') void capture.current.pause()
        else void capture.current.resume()
      }),
    []
  )

  const main = useRef<HTMLElement>(null)
  // The pages share one scroll area: a new one starts from its top.
  useLayoutEffect(() => {
    if (main.current) main.current.scrollTop = 0
  }, [page])

  if (!init || !settings || !snap) return <div className="boot">Serotonin…</div>

  const patch = async (p: Parameters<typeof api.patchSettings>[0]) => {
    setSettings(await api.patchSettings(p))
  }
  const go = (p: Page, s?: string) => {
    setPage(p)
    setSub(s)
  }
  const ctx: Ctx = { init, settings, patch, go }
  setLang(settings.uiLang)

  if (!settings.onboarded) return <Onboarding ctx={ctx} asr={asr} />

  // A live conversation comes first: the tour waits until it is over.
  const touring = !snap.sessionId && (askedTour || !settings.tourDone)
  const endTour = () => {
    setAskedTour(false)
    if (!settings.tourDone) void patch({ tourDone: true })
    go('home')
  }

  const nav: [Page, string, LucideIcon][] = [
    ['home', t('Главная'), House],
    ['train', t('Подготовка'), Dumbbell],
    ['live', t('Сессия'), AudioLines],
    ['history', t('История'), HistoryIcon],
    ['profile', t('Профиль и документы'), FileUser],
    ['settings', t('Настройки'), Settings2]
  ]

  return (
    <>
      <div className="shell" inert={touring}>
        <div className="drag" />
        <aside className="side">
          <div className="brand">Serotonin</div>
          <nav>
            {nav.map(([p, label, Icon]) => (
              <button key={p} data-tour={`nav-${p}`} className={page === p ? 'on' : ''} aria-current={page === p ? 'page' : undefined} onClick={() => go(p)}>
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                {t(label)}
                {p === 'live' && snap.sessionId && <span className={`dot ${snap.listening ? 'ok' : 'warn'}`} />}
              </button>
            ))}
          </nav>
          <div className="grow" />
          <div className="side-foot">
            {(snap.update.state === 'available' || snap.update.state === 'ready') && !snap.sessionId && (
              <button className="btn sm" onClick={() => go('settings', 'diagnostics')}>
                <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                {t('Версия {v}', { v: snap.update.version })}
              </button>
            )}
            {snap.sessionId && (
              <button className="btn danger sm" onClick={() => void api.session.panic()} title={settings.shortcuts.panic}>
                <OctagonX size={16} strokeWidth={1.75} aria-hidden="true" />
                {t('Аварийная остановка')}
              </button>
            )}
            {!snap.sessionId && (
              <button className="btn ghost sm" data-tour="help" onClick={() => setAskedTour(true)}>
                <CircleQuestionMark size={16} strokeWidth={1.75} aria-hidden="true" />
                {t('Как пользоваться')}
              </button>
            )}
            <div className="faint small">
              v{init.version} · {settings.offline ? t('офлайн') : 'BYOK'}
            </div>
          </div>
        </aside>
        <main className="main scroll" ref={main}>
          {page === 'home' && <Home ctx={ctx} snap={snap} />}
          {page === 'train' && <Train ctx={ctx} snap={snap} tab={sub} />}
          {page === 'live' && (snap.mock ? <MockRun ctx={ctx} snap={snap} mock={snap.mock} /> : <Live ctx={ctx} snap={snap} />)}
          {page === 'history' && <History initial={sub} />}
          {page === 'profile' && <ProfilePage ctx={ctx} />}
          {page === 'settings' && <SettingsPage ctx={ctx} snap={snap} asr={asr} tab={sub} />}
        </main>
      </div>
      {touring && <Tour ctx={ctx} page={page} onEnd={endTour} />}
    </>
  )
}
