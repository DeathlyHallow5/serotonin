import { t, UI_LANG_NAMES } from '@shared/i18n'
import type { AppSnapshot, Lang, MockState } from '@shared/types'
import { ArrowRight, Pause, Play, Square, Volume2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { api } from '../lib/api'
import { useAsync } from '../lib/hooks'
import { pretty } from '../lib/keys'
import { say, useVoice } from '../lib/speech'
import type { Ctx } from './App'
import { ErrorText } from './ui'
import { voiceState } from './Home'
import { Voices } from './Voices'

const COUNTS = [3, 6, 10]
const LANGS: Lang[] = ['ru', 'uk', 'en', 'pl']

export function MockSetup({ ctx }: { ctx: Ctx }) {
  const s = ctx.settings
  const [questions, setQuestions] = useState(s.mock.questions)
  const [speak, setSpeak] = useState(s.mock.speak)
  const [lang, setLangChoice] = useState<Lang>(s.asr.language !== 'auto' ? s.asr.language : s.uiLang === 'zh' ? 'en' : s.uiLang)
  const [err, setErr] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [preview] = useAsync(() => api.preview(), [s.roles])
  const voice = useVoice(lang)
  const cloud = preview?.recipients.some((r) => !r.local)
  const mic = s.audio.captureMic && s.consent.mic

  const start = async () => {
    setBusy(true)
    setErr(null)
    try {
      await api.mock.start({ questions, speak, lang })
    } catch (e) {
      setErr((e as Error).message)
      setBusy(false)
    }
  }

  return (
    <section className="card col train-card">
      <div>
        <h2>{t('Пробное собеседование')}</h2>
        <p className="muted">
          {t('Приложение задаёт вопросы по вакансии и резюме, слушает ответы и переспрашивает, если ответ неполный. Подсказок нет, разбор будет в конце.')}
        </p>
      </div>
      <div className="mock-set">
        <div className="col" style={{ gap: 6 }}>
          <span className="small muted">{t('Сколько вопросов')}</span>
          <div className="modes">
            {COUNTS.map((n) => (
              <button key={n} className={questions === n ? 'on' : ''} aria-pressed={questions === n} onClick={() => setQuestions(n)}>
                {n}
              </button>
            ))}
          </div>
        </div>
        <label className="field">
          <span>{t('Язык собеседования')}</span>
          <select className="input" value={lang} onChange={(e) => setLangChoice(e.target.value as Lang)}>
            {LANGS.map((k) => (
              <option key={k} value={k}>
                {UI_LANG_NAMES[k]}
              </option>
            ))}
          </select>
        </label>
        <label className={`check-line ${voice ? '' : 'muted'}`}>
          <input type="checkbox" checked={speak && !!voice} disabled={!voice} onChange={(e) => setSpeak(e.target.checked)} />
          <span>
            {t('Читать вопросы вслух')}
            <span className="small muted">{voice ? voice.name : t('В системе нет голоса для этого языка')}</span>
          </span>
        </label>
      </div>
      {!mic && <div className="banner warn small">{t('Микрофон выключен в настройках, ответы придётся печатать.')}</div>}
      {!(s.history && s.consent.history) && <div className="banner warn small">{t('История выключена, поэтому разбора в конце не будет.')}</div>}
      <ErrorText text={err} />
      <div className="row wrap">
        <button className="btn primary" disabled={busy || !s.roles.quick_answer} onClick={() => void start()}>
          {t('Начать собеседование')}
        </button>
        <span className="small muted grow">
          {!s.roles.quick_answer
            ? t('Не выбрана модель для ответов — откройте «Провайдеры»')
            : cloud
              ? t('Вакансия, резюме и текст ваших ответов уйдут выбранной модели. Голос останется на компьютере.')
              : t('Всё останется на этом компьютере.')}
        </span>
      </div>
    </section>
  )
}

export function MockRun({ ctx, snap, mock }: { ctx: Ctx; snap: AppSnapshot; mock: MockState }) {
  const [typed, setTyped] = useState('')
  const [busy, setBusy] = useState(false)
  const voice = useVoice(mock.lang)
  const spoken = useRef('')
  const speak = ctx.settings.mock.speak && !!voice
  const answering = mock.phase === 'answering'

  useEffect(() => {
    // Keyed by the moment too: the same question may be asked again after an error.
    const key = `${mock.sinceMs}:${mock.question}`
    if (!speak || !answering || spoken.current === key) return
    spoken.current = key
    say(mock.question, voice!)
  }, [mock, speak, answering, voice])
  useEffect(() => () => window.speechSynthesis.cancel(), [])

  const said = [
    ...snap.segments.filter((x) => x.source === 'user' && x.endMs >= mock.sinceMs && !!mock.question).map((x) => x.text),
    ...(answering && snap.partial.user ? [snap.partial.user] : [])
  ].join(' ')

  const done = async () => {
    window.speechSynthesis.cancel()
    setBusy(true)
    try {
      const text = typed
      setTyped('')
      await api.mock.answered(text)
    } finally {
      setBusy(false)
    }
  }
  const finish = async () => {
    window.speechSynthesis.cancel()
    const id = snap.sessionId
    const review = mock.n > 0 && ctx.settings.history && ctx.settings.consent.history
    await api.session.stop()
    if (review && id) ctx.go('history', id)
    else ctx.go('train', 'mock')
  }

  return (
    <div className="page mock">
      <div className="live-bar row wrap">
        <span className="muted">
          {mock.n > 0 ? t('Вопрос {n} из {total}', { n: mock.n, total: mock.total }) : t('Пробное собеседование')}
          {mock.followUp && ` · ${t('уточнение')}`}
        </span>
        <span className="grow" />
        {mock.phase !== 'finished' && (
          <button className="btn" onClick={() => void api.session.toggleListen()}>
            {snap.listening ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {snap.listening ? t('Пауза') : t('Продолжить')}
          </button>
        )}
        <button className="btn" onClick={() => void finish()}>
          <Square size={16} aria-hidden="true" />
          {t('Завершить')}
        </button>
      </div>
      <Voices threads={12} knot={0.6} state={{ ...voiceState(snap), answering: mock.phase === 'thinking' }} />
      <div className="mock-q" aria-live="polite">
        {mock.phase === 'finished' ? (
          <>
            <h1>{t('Вопросы закончились')}</h1>
            <p className="muted">{t('Дальше модель разберёт ответы: что получилось, чего не хватило и как можно было сказать.')}</p>
            <button className="btn primary big" onClick={() => void finish()}>
              {t('К итогам')}
            </button>
          </>
        ) : (
          <>
            <h1 className={mock.phase === 'thinking' ? 'dim' : ''}>{mock.question || t('Готовлю первый вопрос…')}</h1>
            {mock.phase === 'thinking' && mock.question && <p className="muted">{t('Обдумываю следующий вопрос…')}</p>}
            {speak && answering && (
              <button className="btn sm ghost" onClick={() => say(mock.question, voice!)}>
                <Volume2 size={16} aria-hidden="true" />
                {t('Повторить вслух')}
              </button>
            )}
          </>
        )}
      </div>
      {mock.error && (
        <div className="banner error row between" role="alert">
          <span>{mock.error.message}</span>
          <button className="btn sm" onClick={() => void (mock.error!.budget ? api.approveBudget().then(api.mock.retry) : api.mock.retry())}>
            {mock.error.budget ? t('Продолжить сверх лимита') : t('Повторить')}
          </button>
        </div>
      )}
      {mock.phase !== 'finished' && (
        <section className="mock-a">
          <span className="small muted">{t('Ваш ответ')}</span>
          <p className={said ? '' : 'faint'}>{said || (snap.listening ? t('Говорите, когда будете готовы. Ответ появится здесь.') : t('Пауза.'))}</p>
          <div className="row wrap">
            <input
              className="input grow"
              placeholder={t('Или напечатайте ответ')}
              aria-label={t('Или напечатайте ответ')}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && answering && !busy && void done()}
            />
            <button className="btn primary" disabled={!answering || busy} onClick={() => void done()} title={pretty(ctx.settings.shortcuts.answerNow)}>
              {said || typed.trim() ? t('Ответ готов') : t('Пропустить вопрос')}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
