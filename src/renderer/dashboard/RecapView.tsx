import { t } from '@shared/i18n'
import { VERDICT_LABEL } from '@shared/recap'
import type { Recap, RecapStatus } from '@shared/types'
import { useCallback, useEffect, useRef, useState } from 'react'
import { api } from '../lib/api'

function Points({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <section>
      <h3>{title}</h3>
      <ul>
        {items.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </section>
  )
}

function Report({ r }: { r: Recap }) {
  return (
    <div className="recap">
      <p className="recap-overview">{r.overview}</p>
      {!r.heard && <div className="banner warn small">{t('Микрофон не записывался, поэтому ваши ответы не оценены. Ниже вопросы и варианты ответов.')}</div>}
      <Points title={t('Слабые места')} items={r.weak} />
      {!!r.study.length && (
        <section>
          <h3>{t('Что подтянуть')}</h3>
          <ol>
            {r.study.map((x, i) => (
              <li key={i}>
                <b>{x.topic}</b>
                {x.why && <div className="muted">{x.why}</div>}
              </li>
            ))}
          </ol>
        </section>
      )}
      <Points title={t('Что получилось')} items={r.strengths} />
      <section>
        <h3>{t('Разбор ответов')}</h3>
        {r.items.map((x, i) => (
          <article key={i} className="recap-item">
            <div className="recap-q">
              <span className="faint small mono">{x.at}</span>
              <h4>{x.question}</h4>
              <span className={`verdict ${x.verdict}`}>{t(VERDICT_LABEL[x.verdict])}</span>
            </div>
            <dl>
              {x.answer && (
                <>
                  <dt>{t('Вы ответили')}</dt>
                  <dd>{x.answer}</dd>
                </>
              )}
              {x.missing && (
                <>
                  <dt>{t('Чего не хватило')}</dt>
                  <dd>{x.missing}</dd>
                </>
              )}
              {x.better && (
                <>
                  <dt className="better">{t('Можно сказать так')}</dt>
                  <dd>{x.better}</dd>
                </>
              )}
            </dl>
          </article>
        ))}
      </section>
      <div className="faint small">{t('Оценки ставит модель {model}, она может ошибаться. Важное перепроверьте.', { model: r.model })}</div>
    </div>
  )
}

export function RecapView({ sessionId, recap, hasTranscript, onReady }: { sessionId: string; recap: Recap | null; hasTranscript: boolean; onReady: () => void }) {
  const [st, setSt] = useState<RecapStatus | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<{ message: string; budget: boolean } | null>(null)
  const alive = useRef(true)

  const generate = useCallback(async () => {
    setBusy(true)
    setError(null)
    try {
      const r = await api.recap.generate(sessionId)
      if (!alive.current) return
      if (r.ok) onReady()
      else setError(r)
    } catch (e) {
      if (alive.current) setError({ message: (e as Error).message, budget: false })
    } finally {
      if (alive.current) setBusy(false)
    }
    // onReady is a new function on every render of the parent; it only reloads the page data.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId])

  useEffect(() => {
    alive.current = true
    void api.recap.status(sessionId).then((s) => {
      if (!alive.current) return
      setSt(s)
      if (s.running) void generate()
    })
    return () => {
      alive.current = false
    }
  }, [sessionId, generate])

  useEffect(() => {
    if (!busy) return
    const timer = setInterval(() => void api.recap.status(sessionId).then((s) => alive.current && setSt(s)), 700)
    return () => clearInterval(timer)
  }, [busy, sessionId])

  if (!hasTranscript) return null
  const target = st?.target
  const run = st?.running
  return (
    <section className="recap-box col">
      <div className="row between">
        <h2>{t('Итоги')}</h2>
        {recap && !busy && (
          <button className="btn sm ghost" onClick={() => void generate()} disabled={!target}>
            {t('Подвести заново')}
          </button>
        )}
      </div>
      {error && (
        <div className="banner error row between" role="alert">
          <span>{error.message}</span>
          {error.budget && (
            <button className="btn sm" onClick={() => void api.approveBudget().then(generate)}>
              {t('Продолжить сверх лимита')}
            </button>
          )}
        </div>
      )}
      {busy ? (
        <div className="col" style={{ gap: 8 }} role="status">
          <span>
            {run && run.total > 0 && run.done === run.total - 1
              ? t('Собираю выводы…')
              : run && run.total > 2
                ? t('Разбираю разговор: часть {n} из {total}…', { n: run.done + 1, total: run.total - 1 })
                : t('Разбираю разговор…')}
          </span>
          <progress max={run?.total || 1} value={run?.done ?? 0} aria-label={t('Итоги')} />
        </div>
      ) : (
        !recap && (
          <>
            <p className="muted">{t('Модель разберёт разговор: какие были вопросы, что вы ответили, где слабые места и что подтянуть.')}</p>
            <div className="row wrap">
              <button className="btn primary" onClick={() => void generate()} disabled={!target}>
                {t('Подвести итоги')}
              </button>
              <span className="small muted grow">
                {!target
                  ? st && t('Не выбрана модель для ответов — откройте «Провайдеры»')
                  : target.local
                    ? t('Всё останется на этом компьютере: {model}.', { model: target.model })
                    : t('Весь транскрипт этой сессии уйдёт в облако: {label}, {model}.', { label: target.label, model: target.model })}
              </span>
            </div>
          </>
        )
      )}
      {recap && !busy && <Report r={recap} />}
    </section>
  )
}
