import { t } from '@shared/i18n'
import type { InterviewType } from '@shared/types'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { Ctx } from './App'

const MAX = 20

/** Interview types of the user's own: terms for recognition and wishes for the answers. */
export function InterviewTypes({ ctx }: { ctx: Ctx }) {
  const all = ctx.settings.interviewTypes
  const [edit, setEdit] = useState<{ id: InterviewType['id'] | null; name: string; hint: string; terms: string } | null>(null)

  const save = async () => {
    const next: InterviewType = {
      id: edit!.id ?? `custom:${crypto.randomUUID().slice(0, 8)}`,
      name: edit!.name.trim(),
      hint: edit!.hint.trim(),
      terms: [
        ...new Set(
          edit!.terms
            .split(/[,\n]/)
            .map((x) => x.trim())
            .filter(Boolean)
        )
      ].slice(0, 100)
    }
    await ctx.patch({ interviewTypes: edit!.id ? all.map((x) => (x.id === next.id ? next : x)) : [...all, next] })
    setEdit(null)
  }

  return (
    <section className="card col" data-tour="types">
      <div className="row between wrap">
        <h2>{t('Свои типы интервью')}</h2>
        {!edit && all.length < MAX && (
          <button className="btn sm" onClick={() => setEdit({ id: null, name: '', hint: '', terms: '' })}>
            <Plus size={16} aria-hidden="true" />
            {t('Новый тип')}
          </button>
        )}
      </div>
      <p className="muted small" style={{ margin: 0 }}>
        {t(
          'Свой тип появится в списке «Тип интервью». Термины помогают распознаванию писать их правильно, пожелания учитываются в подсказках, пробном собеседовании и разборах.'
        )}
      </p>
      {all.map((x) =>
        edit?.id === x.id ? null : (
          <div key={x.id} className="row type-line">
            <div className="grow">
              <b>{x.name}</b>
              {(x.hint || !!x.terms.length) && <div className="small muted">{[x.hint, x.terms.join(', ')].filter(Boolean).join(' · ')}</div>}
            </div>
            <button
              className="btn sm ghost"
              title={t('Изменить')}
              aria-label={t('Изменить')}
              onClick={() => setEdit({ id: x.id, name: x.name, hint: x.hint, terms: x.terms.join(', ') })}
            >
              <Pencil size={16} aria-hidden="true" />
            </button>
            <button
              className="btn sm ghost"
              title={t('Удалить')}
              aria-label={t('Удалить')}
              onClick={() => void ctx.patch({ interviewTypes: all.filter((y) => y.id !== x.id) })}
            >
              <Trash2 size={16} aria-hidden="true" />
            </button>
          </div>
        )
      )}
      {edit && (
        <form
          className="col"
          onSubmit={(e) => {
            e.preventDefault()
            if (edit.name.trim()) void save()
          }}
        >
          <label className="field">
            <span>{t('Название типа')}</span>
            <input
              className="input"
              autoFocus
              maxLength={80}
              value={edit.name}
              onChange={(e) => setEdit({ ...edit, name: e.target.value })}
              placeholder={t('Например: SOC-аналитик')}
            />
          </label>
          <label className="field">
            <span>{t('Что учитывать в ответах')}</span>
            <textarea
              className="input"
              maxLength={800}
              value={edit.hint}
              onChange={(e) => setEdit({ ...edit, hint: e.target.value })}
              placeholder={t('Например: разбор инцидентов, приоритеты алертов, шаги по порядку. Отвечать от лица первой линии.')}
            />
          </label>
          <label className="field">
            <span>{t('Термины через запятую')}</span>
            <input
              className="input"
              value={edit.terms}
              onChange={(e) => setEdit({ ...edit, terms: e.target.value })}
              placeholder="SIEM, Splunk, Sigma, MITRE"
            />
          </label>
          <div className="row">
            <button className="btn primary" disabled={!edit.name.trim()}>
              {t('Сохранить')}
            </button>
            <button type="button" className="btn ghost" onClick={() => setEdit(null)}>
              {t('Отмена')}
            </button>
          </div>
        </form>
      )}
    </section>
  )
}
