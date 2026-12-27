import { t } from '@shared/i18n'
import type { AppSnapshot } from '@shared/types'
import { useState } from 'react'
import { api } from '../../lib/api'
import type { Ctx } from '../App'
import { ErrorText, Section, Toggle } from '../ui'

export function Updates({ ctx, snap }: { ctx: Ctx; snap: AppSnapshot }) {
  const u = snap.update
  const [err, setErr] = useState<string | null>(null)
  const act = (fn: () => Promise<void>) => {
    setErr(null)
    void fn().catch((e: Error) => setErr(e.message))
  }
  const mb = (n: number) => Math.round(n / 1024 / 1024)
  const offline = ctx.settings.offline
  return (
    <Section
      title={t('Обновления')}
      aside={
        <button className="btn sm" disabled={offline || u.state === 'checking' || u.state === 'downloading'} onClick={() => act(api.update.check)}>
          {u.state === 'checking' ? t('Проверяю…') : t('Проверить сейчас')}
        </button>
      }
    >
      <ErrorText text={err ?? (u.state === 'error' ? u.message : null)} />
      {u.state === 'available' && (
        <div className="banner row between">
          <span>
            {t('Вышла версия {v}, у вас {cur}.', { v: u.version, cur: ctx.init.version })}{' '}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                void api.open(u.url)
              }}
            >
              {t('Что нового')}
            </a>
          </span>
          {u.canInstall && (
            <button className="btn primary sm" onClick={() => act(api.update.download)}>
              {t('Скачать')}
            </button>
          )}
        </div>
      )}
      {u.state === 'downloading' && (
        <div className="col" style={{ gap: 8 }} role="status">
          <span>{t('Загружаю версию {v}: {a} из {b} МБ', { v: u.version, a: mb(u.received), b: mb(u.total) })}</span>
          <progress className="bar" max={u.total} value={u.received} aria-label={t('Обновления')} />
        </div>
      )}
      {u.state === 'ready' && (
        <div className="banner row between">
          <span>{t('Версия {v} скачана и проверена. Приложение закроется, и откроется установщик. Настройки и история останутся.', { v: u.version })}</span>
          <button className="btn primary sm" disabled={!!snap.sessionId} onClick={() => act(api.update.install)}>
            {t('Установить')}
          </button>
        </div>
      )}
      {u.state === 'none' && <div className="small muted">{t('У вас последняя версия, {v}.', { v: ctx.init.version })}</div>}
      <Toggle
        on={ctx.settings.updates.check}
        onChange={(check) => void ctx.patch({ updates: { check } })}
        label={t('Раз в день узнавать о новой версии')}
        hint={
          offline
            ? t('Сейчас включён офлайн-режим, поэтому проверок нет.')
            : t('Приложение спрашивает у GitHub номер последнего выпуска. О вас и ваших разговорах ничего не отправляется, скачивание только по кнопке.')
        }
      />
    </Section>
  )
}
