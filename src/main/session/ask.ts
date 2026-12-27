import { t } from '@shared/i18n'
import type { ChatMessage, Profile, Settings, UiLang } from '@shared/types'
import type { BudgetManager } from '../budget/budget'
import { fence } from '../context/prompt'
import type { Chunk } from '../context/retrieval'
import { ProviderError, toAppError } from '../providers/errors'
import { runStream } from '../providers/runner'
import type { Db } from '../storage/db'
import type { ResolvedTarget } from './manager'

// The first token of a long reply comes after the model has read the whole prompt.
const MIN_TIMEOUT_MS = 120_000

export const UI_NAME: Record<UiLang, string> = { ru: 'Russian', uk: 'Ukrainian', en: 'English', zh: 'Simplified Chinese', pl: 'Polish' }

export interface AskDeps {
  settings(): Settings
  db: Db
  budget: BudgetManager
  newId(): string
  log(kind: string, data: unknown): void
}

/** What kept a request from being sent, in words for the user. */
export class Refused extends Error {
  constructor(
    message: string,
    readonly budget = false
  ) {
    super(message)
  }
}

export interface Ask<T> {
  sessionId: string | null
  target: ResolvedTarget
  signal: AbortSignal
  rules: string
  user: string
  maxTokens: number
  temperature?: number
  /** Names the job in the technical log. */
  kind: string
  /** null: the reply was not what I asked for. */
  parse(text: string): T | null
}

export async function askModel<T>(d: AskDeps, a: Ask<T>): Promise<T> {
  const { target } = a
  const messages: ChatMessage[] = [
    { role: 'system', content: a.rules },
    { role: 'user', content: a.user }
  ]
  // Models forget the format now and then; the second attempt nearly always keeps to it.
  for (let attempt = 0; attempt < 2; attempt++) {
    const s = d.settings()
    if (!target.isLocal && s.offline) throw new Refused(t('Офлайн-режим: эта модель работает в облаке'))
    if (!target.isLocal && !s.consent.cloud) throw new Refused(t('Отправка в облако не разрешена'))
    const gate = d.budget.canStart(target.isLocal)
    if (!gate.ok) {
      const money = gate.reason !== 'rate' && gate.reason !== 'concurrency'
      throw new Refused(money ? gate.reason : t('Лимит запросов приложения — подождите или увеличьте лимит'), money)
    }
    d.budget.begin()
    let usage: { inputTokens: number; outputTokens: number } | null = null
    let text: string
    try {
      const res = await runStream(
        target.adapter,
        { model: target.model, messages, maxTokens: a.maxTokens, temperature: a.temperature ?? 0.2 },
        a.signal,
        { onText: () => {} },
        { timeoutMs: Math.max(target.cfg.timeoutMs, MIN_TIMEOUT_MS) }
      )
      usage = res.usage
      text = res.text
    } finally {
      const cost = d.budget.end(target.cfg.id, target.model, target.isLocal, usage)
      if (usage) d.db.addUsage(d.newId(), a.sessionId, target.cfg.id, target.model, usage.inputTokens, usage.outputTokens, cost)
    }
    const parsed = a.parse(text)
    if (parsed) return parsed
    d.log(`${a.kind}_format`, { model: target.model, attempt, chars: text.length })
  }
  throw new Refused(t('Модель ответила не в том формате. Попробуйте ещё раз или выберите другую модель.'))
}

export function failure(e: unknown, kind: string, cancelled: string, log: AskDeps['log']): { ok: false; message: string; budget: boolean } {
  if (e instanceof Refused) return { ok: false, message: e.message, budget: e.budget }
  const err = e instanceof ProviderError ? e.appError : toAppError(e)
  log(`${kind}_error`, { code: err.code, status: err.status })
  if (err.code === 'cancelled') return { ok: false, message: cancelled, budget: false }
  return { ok: false, message: err.detail ? `${err.message}: ${err.detail}` : err.message, budget: false }
}

export function json(text: string): Record<string, unknown> | null {
  const from = text.indexOf('{')
  const to = text.lastIndexOf('}')
  if (from < 0 || to <= from) return null
  try {
    const v: unknown = JSON.parse(text.slice(from, to + 1))
    return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null
  } catch {
    return null
  }
}

/** Complete objects from a reply that was cut off at the size limit. */
export function rescue(text: string): unknown[] {
  const start = text.indexOf('[')
  const out: unknown[] = []
  let depth = 0
  let from = 0
  let quoted = false
  for (let i = start + 1; start >= 0 && i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '\\') i++
      else if (c === '"') quoted = false
    } else if (c === '"') quoted = true
    else if (c === '{') {
      if (depth++ === 0) from = i
    } else if (c === '}' && --depth === 0) {
      try {
        out.push(JSON.parse(text.slice(from, i + 1)))
      } catch {
        // Not an item: skipped, the others are still good.
      }
    } else if (c === ']' && depth === 0) break
  }
  return out
}

export const str = (v: unknown, max = 1200): string => (typeof v === 'string' ? v.trim().slice(0, max) : '')
export const strings = (v: unknown, max: number): string[] =>
  Array.isArray(v)
    ? v
        .map((x) => str(x, 400))
        .filter(Boolean)
        .slice(0, max)
    : []

export function documents(chunks: Chunk[], profile: Profile, max: number): string {
  const parts: string[] = []
  for (const [kind, tag] of [
    ['jd', 'job'],
    ['cv', 'cv'],
    ['notes', 'notes']
  ] as const) {
    const own = kind === 'notes' && profile.notes.trim() ? [profile.notes.trim()] : []
    const text = [...own, ...chunks.filter((c) => c.kind === kind).map((c) => c.text)].map(fence).join('\n\n').slice(0, max)
    if (text) parts.push(`<${tag}>\n${text}\n</${tag}>`)
  }
  return parts.join('\n\n')
}
