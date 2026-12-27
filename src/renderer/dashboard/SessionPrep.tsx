import { t } from '@shared/i18n'
import type { Profile } from '@shared/types'
import { Plus } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { api } from '../lib/api'
import type { Ctx } from './App'
import { PRESET_LABEL, ProfileDocs } from './ProfilePage'

const SAVE_MS = 500
/** The prompt takes only this much of the notes (see buildPrompt). */
const NOTES_USED = 600

/** What the conversation is about, set right before it starts. It edits the chosen profile, so the next time it is still there. */
export function SessionPrep({ ctx }: { ctx: Ctx }) {
  const [profiles, setProfiles] = useState<Profile[] | null>(null)
  const pending = useRef<Profile | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const activeId = ctx.settings.activeProfileId

  const flush = useCallback(async () => {
    clearTimeout(timer.current)
    const p = pending.current
    pending.current = null
    if (p) await api.profiles.upsert(p)
  }, [])

  useEffect(() => {
    let live = true
    void flush()
      .then(() => api.profiles.list())
      .then((l) => live && setProfiles(l))
    return () => {
      live = false
    }
  }, [activeId, flush])
  useEffect(() => () => void flush(), [flush])

  const draft = profiles?.find((p) => p.id === activeId) ?? profiles?.[0]
  if (!profiles || !draft) return null

  const edit = (change: Partial<Profile>) => {
    const next = { ...draft, ...change }
    setProfiles(profiles.map((p) => (p.id === next.id ? next : p)))
    pending.current = next
    clearTimeout(timer.current)
    timer.current = setTimeout(() => void flush(), SAVE_MS)
  }

  return (
    // Leaving a field saves at once: a click on the start button must find the latest text.
    <section className="card prep" data-tour="prep" onBlur={() => void flush()}>
      <h2>{t('Подготовка к разговору')}</h2>
      <div className="prep-grid">
        <div className="col" style={{ gap: 6 }}>
          <label className="small muted" htmlFor="prep-profile">
            {t('Профиль')}
          </label>
          <div className="prep-pick">
            <select id="prep-profile" className="input" value={draft.id} onChange={(e) => void ctx.patch({ activeProfileId: e.target.value })}>
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <button
              className="btn"
              title={t('Новый профиль')}
              aria-label={t('Новый профиль')}
              onClick={async () => {
                const p = await api.profiles.upsert({ id: '', name: t('Новый профиль'), preset: draft.preset, style: draft.style, notes: '' })
                await ctx.patch({ activeProfileId: p.id })
              }}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        <label className="field">
          <span>{t('Компания и вакансия')}</span>
          <input className="input" value={draft.name} onChange={(e) => edit({ name: e.target.value })} />
        </label>
        <label className="field">
          <span>{t('Тип интервью')}</span>
          <select className="input" value={draft.preset} onChange={(e) => edit({ preset: e.target.value as Profile['preset'] })}>
            {Object.entries(PRESET_LABEL).map(([k, v]) => (
              <option key={k} value={k}>
                {t(v)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="field">
        <span>{t('О чём будет разговор и что учесть')}</span>
        <textarea
          className="input"
          value={draft.notes}
          onChange={(e) => edit({ notes: e.target.value })}
          placeholder={t('Например: второй этап, спросят про OWASP и отчёты. Мой опыт: три года веб-разработки.')}
        />
      </label>
      {draft.notes.trim().length > NOTES_USED && (
        <div className="small muted">
          {t('В подсказки попадут первые {max} знаков, сейчас {n}. Длинный текст лучше добавить документом.', {
            max: NOTES_USED,
            n: draft.notes.trim().length
          })}
        </div>
      )}
      <ProfileDocs profileId={draft.id} />
    </section>
  )
}
