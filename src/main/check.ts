import { t } from '@shared/i18n'
import type { CheckResult, Settings } from '@shared/types'
import type { AsrManager } from './asr/manager'
import type { BudgetManager } from './budget/budget'
import { toAppError } from './providers/errors'
import type { ProviderRegistry } from './providers/registry'
import { runStream } from './providers/runner'
import type { Db } from './storage/db'

// A model that needs longer than this for one word is too slow for a call; a local one may have to be loaded first.
const MODEL_MS = { cloud: 12_000, local: 60_000 }
const SLOW_MS = 4_000

/** Recognizes what the microphone has just recorded: the whole path a phrase takes in a session. */
export async function checkAsr(asr: Pick<AsrManager, 'status' | 'transcribe'>, pcm: Int16Array | null): Promise<CheckResult> {
  const st = asr.status
  if (!st.binary || !st.modelPresent) return { ok: false, detail: t('Не установлено — откройте «Речь и звук» → «Установить»') }
  const t0 = Date.now()
  try {
    // Without a recording a second of silence still shows that the engine starts and answers.
    const text = await asr.transcribe(pcm ?? new Int16Array(16000))
    if (text === null) return { ok: false, detail: asr.status.error ?? t('не запускается') }
    const ms = Date.now() - t0
    return pcm && text
      ? { ok: true, detail: t('Услышано: «{text}», {ms} мс', { text: text.slice(0, 120), ms }) }
      : { ok: true, detail: t('Работает, но слов в записи нет') }
  } catch (e) {
    return { ok: false, detail: asr.status.error ?? toAppError(e).message }
  }
}

export interface ModelCheckDeps {
  settings: Settings
  registry: ProviderRegistry
  budget: BudgetManager
  db: Db
  newId(): string
}

/** One real, tiny request: a valid key and a known model name say nothing about an empty balance. */
export async function checkModel(d: ModelCheckDeps): Promise<CheckResult> {
  const target = d.registry.resolve('quick_answer', d.settings)
  if (!target) return { ok: false, detail: t('Модель не выбрана') }
  if (!target.isLocal && d.settings.offline) return { ok: false, detail: t('Офлайн-режим: эта модель работает в облаке') }
  if (!target.isLocal && !d.settings.consent.cloud) return { ok: false, detail: t('Отправка в облако не разрешена') }
  const gate = d.budget.canStart(target.isLocal)
  if (!gate.ok) {
    const money = gate.reason !== 'rate' && gate.reason !== 'concurrency'
    return { ok: false, detail: money ? gate.reason : t('Лимит запросов приложения — подождите или увеличьте лимит') }
  }
  const key = `${target.cfg.id}/${target.model}`
  const limit = target.isLocal ? MODEL_MS.local : MODEL_MS.cloud
  const signal = AbortSignal.timeout(limit)
  d.budget.begin()
  let usage: { inputTokens: number; outputTokens: number } | null = null
  try {
    const r = await runStream(
      target.adapter,
      { model: target.model, messages: [{ role: 'user', content: 'Reply with exactly: OK' }], maxTokens: 64, temperature: 0 },
      signal,
      { onText: () => {} },
      { timeoutMs: limit, retries: 0 }
    )
    usage = r.usage
    const ms = r.firstTokenMs ?? r.latencyMs
    d.registry.textOk.set(key, r.text.length > 0)
    if (!r.text) return { ok: false, detail: t('Модель {model} прислала пустой ответ', { model: target.model }) }
    const s = (ms / 1000).toFixed(1)
    return ms > SLOW_MS
      ? { ok: null, detail: t('{model} отвечает, но медленно: {s} с до первого слова. Для звонка лучше модель побыстрее.', { model: target.model, s }) }
      : { ok: true, detail: t('{model} отвечает, первое слово через {s} с', { model: target.model, s }) }
  } catch (e) {
    d.registry.textOk.set(key, false)
    if (signal.aborted) return { ok: false, detail: t('{model} не ответила за {s} с', { model: target.model, s: limit / 1000 }) }
    const err = toAppError(e)
    return { ok: false, detail: `${target.cfg.label}: ${err.message}${err.detail ? ` (${err.detail})` : ''}` }
  } finally {
    const cost = d.budget.end(target.cfg.id, target.model, target.isLocal, usage)
    if (usage) d.db.addUsage(d.newId(), null, target.cfg.id, target.model, usage.inputTokens, usage.outputTokens, cost)
  }
}
