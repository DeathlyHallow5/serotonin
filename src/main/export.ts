import { locale, t, tk } from '@shared/i18n'
import { VERDICT_LABEL } from '@shared/recap'
import type { Recap } from '@shared/types'
import { redact } from './storage/redact'

type Row = Record<string, unknown>

const KIND: Record<string, string> = { say: 'Say it', points: tk('Тезисы'), deep: tk('Подробно'), screen: tk('Экран') }

function ts(ms: unknown): string {
  const n = Number(ms ?? 0)
  const m = Math.floor(n / 60000)
  const sec = Math.floor((n % 60000) / 1000)
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

function recapLines(r: Recap): string[] {
  const list = (title: string, items: string[]) => (items.length ? [`### ${title}`, '', ...items.map((x) => `- ${x}`), ''] : [])
  return [
    `## ${t('Итоги')}`,
    '',
    r.overview,
    '',
    ...list(t('Что получилось'), r.strengths),
    ...list(t('Слабые места'), r.weak),
    ...list(
      t('Что подтянуть'),
      r.study.map((x) => `**${x.topic}**: ${x.why}`)
    ),
    ...r.items.flatMap((x) => [
      `### ${x.at ? `${x.at} — ` : ''}${x.question}`,
      '',
      `**${t(VERDICT_LABEL[x.verdict])}**`,
      '',
      ...(x.answer ? [`${t('Вы ответили')}: ${x.answer}`, ''] : []),
      ...(x.missing ? [`${t('Чего не хватило')}: ${x.missing}`, ''] : []),
      ...(x.better ? [`${t('Можно сказать так')}: ${x.better}`, ''] : [])
    ])
  ]
}

export function exportSession(d: { session: Row | undefined; segments: Row[]; questions: Row[]; answers: Row[]; recap: Recap | null }, fmt: 'md' | 'json'): string {
  if (!d.session) throw new Error(t('Сессия не найдена'))
  if (fmt === 'json') return redact(JSON.stringify({ format: 'copilot/session@1', ...d }, null, 2))

  const latest = new Map<string, Row>()
  for (const q of d.questions) latest.set(String(q.id), q)
  const lines: string[] = [
    `# ${d.session.title ?? t('Сессия')}`,
    '',
    t('Начало: {v}', { v: new Date(Number(d.session.started_at)).toLocaleString(locale()) }),
    ''
  ]
  if (d.recap) lines.push(...recapLines(d.recap))
  lines.push(t('## Вопросы и ответы'), '')
  for (const q of latest.values()) {
    lines.push(`### ${ts(q.start_ms)} — ${q.text}`, '')
    for (const a of d.answers.filter((x) => x.question_id === q.id && x.status === 'done')) {
      lines.push(
        `**${KIND[String(a.kind)] ? t(KIND[String(a.kind)]) : a.kind}** · ${a.provider}/${a.model}${a.first_token_ms ? ` · ${t('{ms} мс', { ms: Number(a.first_token_ms) })}` : ''}`,
        '',
        String(a.text),
        ''
      )
    }
  }
  lines.push(t('## Транскрипт'), '')
  for (const s of d.segments) lines.push(`- \`${ts(s.start_ms)}\` **${s.source === 'remote' ? t('Собеседник') : t('Я')}:** ${s.text}`)
  return redact(lines.join('\n'))
}
