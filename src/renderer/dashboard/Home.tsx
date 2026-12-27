import { Fragment, useEffect, useState, type CSSProperties } from 'react'
import type { AppSnapshot, SessionMode } from '@shared/types'
import { api } from '../lib/api'
import { useAsync } from '../lib/hooks'
import { locale, t } from '@shared/i18n'
import { pretty } from '../lib/keys'
import type { Ctx } from './App'
import { QuickCheck } from './QuickCheck'
import { SessionPrep } from './SessionPrep'
import { fmtDate, Status } from './ui'
import { Voices } from './Voices'

let arrived = false

/** One real copy of the text for screen readers; the letters beside it only move, once per launch. */
function Headline({ text }: { text: string }) {
  const [arrive] = useState(() => !arrived)
  useEffect(() => {
    arrived = true
  }, [])
  let i = 0
  // A one-letter word goes to the next line together with the word it belongs to.
  const words = text.replace(/(^| )(\p{L}) /gu, '$1$2\u00a0').split(' ')
  return (
    <h1 className={arrive ? 'arrive' : ''} lang={locale()}>
      <span className="vh">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            {w > 0 && ' '}
            <span className="w">
              {[...word].map((c, k) => (
                <i key={k} style={{ '--i': i++ } as CSSProperties}>
                  {c}
                </i>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </h1>
  )
}

export function voiceState(snap: AppSnapshot) {
  const answering = Object.values(snap.answers).some((a) => a.status === 'streaming')
  return { remote: snap.levels.remote, user: snap.levels.user, answering, still: !!snap.sessionId && !snap.listening }
}

export function Home({ ctx, snap }: { ctx: Ctx; snap: AppSnapshot }) {
  const [mode, setMode] = useState<SessionMode>('practice')
  const [preview] = useAsync(() => api.preview(), [ctx.settings.roles])
  const [sessions] = useAsync(() => api.history.list(), [snap.sessionId])
  const [deck] = useAsync(() => api.cards.deck(), [snap.sessionId])
  const st = snap.status
  const s = ctx.settings
  const noModel = !s.roles.quick_answer
  const noAsr = st.asr.state === 'warn' || (st.asr.state === 'error' && !snap.sessionId)
  const keys = s.shortcuts

  return (
    <div className="page home">
      {snap.notice && !snap.sessionId && <div className="banner warn">{snap.notice}</div>}
      {!snap.sessionId && !!deck?.due.length && (
        <div className="banner row between">
          <span>{t('Карточек к повторению сегодня: {n}. Это около пяти минут.', { n: deck.due.length })}</span>
          <button className="btn sm" onClick={() => ctx.go('train', 'cards')}>
            {t('Открыть карточки')}
          </button>
        </div>
      )}
      {!snap.sessionId && snap.endedSessionId && (
        <div className="banner row between">
          <span>{t('Сессия завершена. Можно разобрать вопросы и ответы.')}</span>
          <button className="btn sm" onClick={() => ctx.go('history', snap.endedSessionId!)}>
            {t('К итогам')}
          </button>
        </div>
      )}
      <section className="stage">
        <Headline text={snap.sessionId ? t('Сессия идёт') : t('Готовы к разговору?')} />
        <div className="wire">
          <Voices state={voiceState(snap)} />
          {snap.sessionId ? (
            <>
              <button className="btn primary big" onClick={() => ctx.go('live')}>
                {t('Открыть сессию')}
              </button>
              <button className="btn big" onClick={() => void api.session.stop()}>
                {t('Завершить')}
              </button>
            </>
          ) : (
            <button className="btn primary big" data-tour="start" disabled={noAsr && noModel} onClick={() => void api.session.start(mode)}>
              {t('Начать сессию')}
            </button>
          )}
        </div>
        <div className="stage-set">
          <div className="col" style={{ gap: 6 }} data-tour="modes">
            <div className="modes">
              {(
                [
                  ['practice', t('Тренировка')],
                  ['live', t('Интервью / звонок')],
                  ['meeting', t('Встреча (только транскрипт)')]
                ] as const
              ).map(([m, label]) => (
                <button key={m} className={mode === m ? 'on' : ''} aria-pressed={mode === m} onClick={() => setMode(m)} disabled={!!snap.sessionId}>
                  {t(label)}
                </button>
              ))}
            </div>
            <div className="modes-note muted">
              {mode === 'practice'
                ? t('Вопросы можно читать вслух самому или вводить текстом — подсказки на ваш голос тоже.')
                : mode === 'live'
                  ? t('Подсказки только на речь собеседника (системный звук). Ваш голос — в транскрипт и контекст.')
                  : t('Без подсказок: транскрипт встречи и вопросы сохраняются локально.')}
            </div>
          </div>
          <div className="col">
            {!snap.sessionId && ctx.init.resumable && (
              <button
                className="btn"
                title={t('{title} · {segments} реплик', { title: ctx.init.resumable.title, segments: ctx.init.resumable.segments })}
                onClick={() => void api.session.resume().then(() => ctx.go('live'))}
              >
                {t('Продолжить прошлую сессию')}
              </button>
            )}
          </div>
        </div>
        {(noModel || noAsr) && (
          <div className="banner warn" style={{ marginTop: 18 }}>
            {noAsr && (
              <div>
                {t('Распознавание речи не установлено.')}{' '}
                <a href="#" onClick={() => ctx.go('settings', 'audio')}>
                  {t('Установить')}
                </a>{' '}
                {t('— или задавайте вопросы текстом.')}
              </div>
            )}
            {noModel && (
              <div>
                {t('Не выбрана модель для ответов.')}{' '}
                <a href="#" onClick={() => ctx.go('settings', 'providers')}>
                  {t('Подключить провайдера')}
                </a>
              </div>
            )}
          </div>
        )}
      </section>

      {!snap.sessionId && <SessionPrep ctx={ctx} />}

      <section className="ready" data-tour="ready">
        <Status name={t('Микрофон')} st={st.mic} />
        <Status name={t('Звук собеседника')} st={st.system} />
        <Status name={t('Распознавание')} st={st.asr} />
        <Status name={t('Модель ответов')} st={st.llm} />
        <Status name={t('Изображения')} st={st.vision} />
        <Status name={t('Оверлей')} st={st.overlay} />
        <Status name={t('Защита экрана')} st={st.protection} />
        <Status name={t('Сеть')} st={st.network} />
        <QuickCheck ctx={ctx} busy={!!snap.sessionId} />
      </section>

      <div className="home-grid">
        <section className="col">
          <h2>{t('Что уходит провайдеру')}</h2>
          {preview?.recipients.length ? (
            <div className="col" style={{ gap: 6 }}>
              {preview.recipients.map((r) => (
                <div key={r.baseUrl} className="row small">
                  <span className={`chip ${r.local ? '' : 'accent'}`}>{r.local ? t('на этом ПК') : t('облако')}</span>
                  <b>{r.label}</b>
                  <span className="faint mono">{new URL(r.baseUrl).host}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="muted small">{t('Провайдер не выбран — никуда.')}</div>
          )}
          <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>
            {preview?.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </section>

        <section className="col" data-tour="keys">
          <h2>{t('Горячие клавиши')}</h2>
          <div className="keys">
            <span>{t('Показать/скрыть подсказки')}</span>
            <kbd>{pretty(keys.toggleOverlay)}</kbd>
            <span>{t('Ответить сейчас')}</span>
            <kbd>{pretty(keys.answerNow)}</kbd>
            <span>{t('Пауза / продолжить')}</span>
            <kbd>{pretty(keys.toggleListen)}</kbd>
            <span>{t('Снимок области экрана')}</span>
            <kbd>{pretty(keys.snapRegion)}</kbd>
            <span>{t('Развернуть / подробно')}</span>
            <kbd>{pretty(keys.expand)}</kbd>
            <span>{t('Аварийная остановка')}</span>
            <kbd>{pretty(keys.panic)}</kbd>
          </div>
        </section>
      </div>

      <section className="col">
        <div className="row between">
          <h2>{t('Последние сессии')}</h2>
          <button className="btn ghost sm" onClick={() => ctx.go('history')}>
            {t('Вся история →')}
          </button>
        </div>
        {sessions?.length ? (
          <div>
            {sessions.slice(0, 5).map((x) => (
              <button key={x.id} className="session-line" onClick={() => ctx.go('history', x.id)}>
                <span className="faint" style={{ width: 120 }}>
                  {fmtDate(x.startedAt)}
                </span>
                <span className="grow">{x.title}</span>
                <span className="muted">{t('{questions} вопр.', { questions: x.questions })}</span>
                {x.status === 'interrupted' && <span className="chip">{t('прервана')}</span>}
              </button>
            ))}
          </div>
        ) : (
          <div className="muted small">
            {t('Пока нет.')} {s.history && s.consent.history ? '' : t('Сохранение истории выключено.')}
          </div>
        )}
      </section>
    </div>
  )
}
