import { t, tk } from '@shared/i18n'
import type { AppSnapshot, BriefStatus, CardDeck, CardGrade, JobTarget, Profile, ProgressRow, ProgressStatus } from '@shared/types'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { api } from '../lib/api'
import { useAsync } from '../lib/hooks'
import type { Ctx } from './App'
import { MockSetup } from './Mock'
import { SessionPrep } from './SessionPrep'
import { fmtDate } from './ui'

const TABS = [
  ['brief', tk('Разбор вакансии')],
  ['mock', tk('Пробное собеседование')],
  ['cards', tk('Карточки')],
  ['progress', tk('Прогресс')]
] as const

export function Train({ ctx, snap, tab }: { ctx: Ctx; snap: AppSnapshot; tab?: string }) {
  const [cur, setCur] = useState<string>(tab ?? 'brief')
  return (
    <div className="page col" style={{ gap: 16 }}>
      <h1>{t('Подготовка')}</h1>
      <nav className="tabs">
        {TABS.map(([id, label]) => (
          <button key={id} className={cur === id ? 'on' : ''} onClick={() => setCur(id)}>
            {t(label)}
          </button>
        ))}
      </nav>
      {snap.sessionId ? (
        <div className="banner">{t('Идёт сессия. Подготовка откроется, когда она закончится.')}</div>
      ) : (
        <>
          {cur === 'brief' && <BriefTab ctx={ctx} />}
          {cur === 'mock' && (
            <>
              <MockSetup ctx={ctx} />
              <SessionPrep ctx={ctx} />
            </>
          )}
          {cur === 'cards' && <CardsTab ctx={ctx} />}
          {cur === 'progress' && <ProgressTab ctx={ctx} />}
        </>
      )}
    </div>
  )
}

interface Outcome {
  ok: boolean
  message?: string
  budget?: boolean
}

/** One long request to the model: its button, where the text goes, waiting and errors. */
function useJob(run: () => Promise<Outcome>, after: () => void, key: string) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<Outcome | null>(null)
  const latest = useRef(key)
  latest.current = key
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => {
    setBusy(false)
    setError(null)
  }, [key])
  const start = async () => {
    // The page may show another profile by the time the answer comes.
    const mine = () => alive.current && latest.current === key
    setBusy(true)
    setError(null)
    let r: Outcome
    try {
      r = await run()
    } catch (e) {
      r = { ok: false, message: (e as Error).message }
    }
    if (!mine()) return
    setBusy(false)
    if (r.ok) after()
    else setError(r)
  }
  return { busy, error, start }
}

function JobError({ error, retry }: { error: Outcome | null; retry: () => void }) {
  if (!error) return null
  return (
    <div className="banner error row between" role="alert">
      <span>{error.message}</span>
      {error.budget && (
        <button className="btn sm" onClick={() => void api.approveBudget().then(retry)}>
          {t('Продолжить сверх лимита')}
        </button>
      )}
    </div>
  )
}

function Where({ target, cloud }: { target: JobTarget | null; cloud: string }) {
  return (
    <span className="small muted grow">
      {!target
        ? t('Не выбрана модель для ответов — откройте «Провайдеры»')
        : target.local
          ? t('Всё останется на этом компьютере: {model}.', { model: target.model })
          : `${cloud} ${target.label}, ${target.model}.`}
    </span>
  )
}

function Waiting({ text }: { text: string }) {
  return (
    <div className="col" style={{ gap: 8 }} role="status">
      <span>{text}</span>
      <progress className="bar" aria-label={text} />
    </div>
  )
}

function List({ title, items, ordered }: { title: string; items: ReactNode[]; ordered?: boolean }) {
  if (!items.length) return null
  const rows = items.map((x, i) => <li key={i}>{x}</li>)
  return (
    <section>
      <h3>{title}</h3>
      {ordered ? <ol>{rows}</ol> : <ul>{rows}</ul>}
    </section>
  )
}

function BriefTab({ ctx }: { ctx: Ctx }) {
  const id = ctx.settings.activeProfileId
  const [st, reload] = useAsync(() => api.brief.status(id), [id])
  const job = useJob(() => api.brief.generate(id), reload, id)
  const joined = useRef('')
  const { start } = job
  useEffect(() => {
    // The page was left while the model was working: join it again.
    if (st?.running && joined.current !== id) {
      joined.current = id
      void start()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st, id])
  return (
    <>
      <SessionPrep ctx={ctx} onDocs={reload} />
      <section className="card col train-card">
        <div className="row between">
          <h2>{t('Вакансия и вы')}</h2>
          {st?.brief && !job.busy && (
            <button className="btn sm ghost" disabled={!st.target || !st.hasJob} onClick={() => void job.start()}>
              {t('Разобрать заново')}
            </button>
          )}
        </div>
        <JobError error={job.error} retry={() => void job.start()} />
        {job.busy ? <Waiting text={t('Сравниваю вакансию с резюме…')} /> : st && !st.brief && <BriefStart st={st} start={() => void job.start()} />}
        {st?.brief && !job.busy && <BriefReport st={st} />}
      </section>
    </>
  )
}

function BriefStart({ st, start }: { st: BriefStatus; start: () => void }) {
  return (
    <>
      <p className="muted">
        {t('Модель сравнит описание вакансии с резюме: что скорее всего спросят, каких требований в резюме нет и что спросить у работодателя.')}
      </p>
      {!st.hasJob ? (
        <div className="banner small">{t('Добавьте описание вакансии в документы выше: файлом или вставкой текста.')}</div>
      ) : (
        <>
          {!st.hasCv && <div className="banner small">{t('Без резюме будут только вопросы. Добавьте его, чтобы увидеть пробелы и сильные стороны.')}</div>}
          <div className="row wrap">
            <button className="btn primary" disabled={!st.target} onClick={start}>
              {t('Разобрать вакансию')}
            </button>
            <Where target={st.target} cloud={t('Вакансия, резюме и заметки уйдут в облако:')} />
          </div>
        </>
      )}
    </>
  )
}

function BriefReport({ st }: { st: BriefStatus }) {
  const b = st.brief!
  return (
    <div className="recap">
      {st.stale && <div className="banner warn small">{t('Документы с тех пор изменились. Разберите вакансию заново.')}</div>}
      <p className="recap-overview">{b.overview}</p>
      <List
        title={t('Чего нет в резюме')}
        items={b.gaps.map((x) => (
          <>
            <b>{x.topic}</b>
            <div className="muted">{x.advice}</div>
          </>
        ))}
      />
      <List title={t('На что опереться')} items={b.strengths} />
      <section>
        <h3>{t('Что скорее всего спросят')}</h3>
        {b.questions.map((x, i) => (
          <details key={i} className="likely">
            <summary>{x.question}</summary>
            {x.why && <p className="muted">{x.why}</p>}
            {x.hint && <p>{x.hint}</p>}
          </details>
        ))}
      </section>
      <List title={t('Что спросить у работодателя')} items={b.ask} />
      <div className="faint small">{t('Разбор сделала модель {model}, она может ошибаться. Важное перепроверьте.', { model: b.model })}</div>
    </div>
  )
}

function CardsTab({ ctx }: { ctx: Ctx }) {
  const [deck, setDeck] = useState<CardDeck | null>(null)
  const [open, setOpen] = useState(false)
  const [passed, setPassed] = useState(0)
  const load = () => api.cards.deck().then(setDeck)
  useEffect(() => void load(), [])
  const grade = async (g: CardGrade | 'hide') => {
    const id = deck!.due[0].id
    if (g === 'hide') await api.cards.hide(id)
    else await api.cards.grade(id, g)
    if (g !== 'again') setPassed((n) => n + 1)
    setOpen(false)
    await load()
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (!deck?.due.length || e.ctrlKey || e.altKey || e.metaKey || (e.target as HTMLElement).closest('button, input, select, textarea, a')) return
      if (!open && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault()
        setOpen(true)
      } else if (open && ['1', '2', '3'].includes(e.key)) void grade((['again', 'hard', 'good'] as const)[Number(e.key) - 1])
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  if (!deck) return null
  const card = deck.due[0]
  return (
    <section className="card col train-card">
      <div className="row between">
        <h2>{t('Карточки по слабым местам')}</h2>
        {deck.total > 0 && <span className="small muted">{t('Всего {total}, твёрдо знаете {known}', { total: deck.total, known: deck.known })}</span>}
      </div>
      {!deck.total ? (
        <>
          <p className="muted">
            {t('Карточки появляются сами: из вопросов, на которые вы ответили неполно, слабо или никак. Подведите итоги разговора, и они будут здесь.')}
          </p>
          <div className="row">
            <button className="btn" onClick={() => ctx.go('history')}>
              {t('Открыть историю')}
            </button>
          </div>
        </>
      ) : !card ? (
        <p>
          {passed ? t('На сегодня всё.') : t('Сегодня повторять нечего.')}{' '}
          {deck.nextAt && <span className="muted">{t('Следующая карточка: {date}.', { date: fmtDate(deck.nextAt) })}</span>}
        </p>
      ) : (
        <div className="flash" key={card.id + passed}>
          <span className="small muted">{t('Осталось сегодня: {n}', { n: deck.due.length })}</span>
          <h3>{card.question}</h3>
          {open ? (
            <>
              <p>{card.better}</p>
              {card.missing && (
                <p className="muted">
                  {t('В прошлый раз не хватило')}: {card.missing}
                </p>
              )}
              <div className="row wrap">
                <button className="btn" onClick={() => void grade('again')}>
                  {t('Не вспомнил(а)')} <kbd>1</kbd>
                </button>
                <button className="btn" onClick={() => void grade('hard')}>
                  {t('С трудом')} <kbd>2</kbd>
                </button>
                <button className="btn primary" onClick={() => void grade('good')}>
                  {t('Знаю')} <kbd>3</kbd>
                </button>
                <span className="grow" />
                <button className="btn sm ghost" onClick={() => void grade('hide')}>
                  {t('Больше не показывать')}
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="muted">{t('Ответьте вслух, потом сравните.')}</p>
              <div className="row">
                <button className="btn primary" onClick={() => setOpen(true)}>
                  {t('Показать ответ')}
                </button>
                <button className="btn ghost" onClick={() => ctx.go('history', card.sessionId)}>
                  {t('Откуда вопрос')}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  )
}

function ProgressTab({ ctx }: { ctx: Ctx }) {
  const [scope, setScope] = useState('all')
  const [profiles] = useAsync<Profile[]>(() => api.profiles.list(), [])
  const [st, reload] = useAsync(() => api.progress.status(scope), [scope])
  const job = useJob(() => api.progress.generate(scope), reload, scope)
  const joined = useRef('')
  const { start } = job
  useEffect(() => {
    if (st?.running && joined.current !== scope) {
      joined.current = scope
      void start()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st, scope])
  if (!st) return null
  const enough = st.rows.length > 1
  return (
    <section className="card col train-card">
      <div className="row between wrap">
        <h2>{t('От разговора к разговору')}</h2>
        {(profiles?.length ?? 0) > 1 && (
          <select className="input" style={{ width: 'auto', maxWidth: 280 }} aria-label={t('Профиль')} value={scope} onChange={(e) => setScope(e.target.value)}>
            <option value="all">{t('Все профили')}</option>
            {profiles!.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        )}
      </div>
      {!st.rows.length ? (
        <p className="muted">{t('Здесь появятся разговоры с итогами: сколько ответов были хорошими и что меняется со временем.')}</p>
      ) : (
        <Rows rows={st.rows} open={(id) => ctx.go('history', id)} />
      )}
      <JobError error={job.error} retry={() => void job.start()} />
      {job.busy ? <Waiting text={t('Сравниваю разговоры…')} /> : enough && <Overall st={st} start={() => void job.start()} />}
      {st.rows.length === 1 && <p className="muted small">{t('Для сравнения нужны итоги хотя бы двух разговоров.')}</p>}
    </section>
  )
}

function Rows({ rows, open }: { rows: ProgressRow[]; open: (id: string) => void }) {
  return (
    <div>
      <div className="legend small muted">
        <span className="good">{t('Хорошо')}</span>
        <span className="partial">{t('Неполно')}</span>
        <span className="weak">{t('Слабо или без ответа')}</span>
      </div>
      {rows
        .slice(-12)
        .reverse()
        .map((r) => {
          const bad = r.weak + r.missed
          const all = r.good + r.partial + bad
          return (
            <button key={r.sessionId} className="prog" onClick={() => open(r.sessionId)}>
              <span className="ellipsis">{r.title}</span>
              <span className="prog-bar" aria-hidden="true">
                {r.good > 0 && <i className="good" style={{ flexGrow: r.good }} />}
                {r.partial > 0 && <i className="partial" style={{ flexGrow: r.partial }} />}
                {bad > 0 && <i className="weak" style={{ flexGrow: bad }} />}
              </span>
              <span className="muted">{t('{good} из {all} хорошо', { good: r.good, all })}</span>
            </button>
          )
        })}
    </div>
  )
}

function Overall({ st, start }: { st: ProgressStatus; start: () => void }) {
  const r = st.report
  if (!r || st.stale)
    return (
      <>
        {r && <div className="banner small">{t('После прошлого сравнения появились новые итоги.')}</div>}
        <div className="row wrap">
          <button className="btn primary" disabled={!st.target} onClick={start}>
            {t('Сравнить разговоры')}
          </button>
          <Where target={st.target} cloud={t('Итоги прошлых разговоров уйдут в облако:')} />
        </div>
        {r && <OverallReport st={st} />}
      </>
    )
  return <OverallReport st={st} />
}

function OverallReport({ st }: { st: ProgressStatus }) {
  const r = st.report!
  return (
    <div className="recap">
      <p className="recap-overview">{r.overview}</p>
      <List
        title={t('Повторяется')}
        items={r.repeating.map((x) => (
          <>
            <b>{x.topic}</b>
            <div className="muted">{x.advice}</div>
          </>
        ))}
      />
      <List title={t('Стало лучше')} items={r.improved} />
      <List title={t('Повторить перед следующим разговором')} items={r.next} ordered />
      <div className="faint small">{t('Сравнение сделала модель {model}, она может ошибаться.', { model: r.model })}</div>
    </div>
  )
}
