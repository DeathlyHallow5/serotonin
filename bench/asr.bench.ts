import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import type { Lang } from '@shared/types'
import { AsrAssets, MODELS, type AsrBackend } from '../src/main/asr/assets'
import { vocabularyFor } from '../src/main/asr/vocabulary'
import { applyVocabulary, stripTags, WhisperSidecar } from '../src/main/asr/whisper'
import { DEFAULT_SETTINGS } from '../src/main/storage/settings'
import { errors, readWav, words } from './score'

// npm run bench:asr — how well speech recognition copes with interview phrases, before and after the vocabulary step.
// BENCH_ASR   folder with the engine and models (the one of the installed app by default; it is only read)
// BENCH_MODEL base, small or turbo; BENCH_BACKEND cpu or cuda; the first installed ones by default
// BENCH_SAVE=1 writes the result over bench/baseline.json, the one later runs are compared with

interface Phrase {
  id: string
  lang: Lang
  text: string
  terms: string[]
}
interface Score {
  phrases: number
  words: number
  raw: number
  fixed: number
  terms: number
  termsRaw: number
  termsFixed: number
}

const ROOT = process.env.BENCH_ASR ?? join(process.env.APPDATA ?? homedir(), 'serotonin', 'asr')
const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toFixed(1)}%` : '–')
/** Terms count only in their exact spelling: it is what the vocabulary step is for. */
const hits = (text: string, terms: string[]) =>
  terms.filter((x) => new RegExp(`(?<![\\p{L}\\p{N}])${x}(?![\\p{L}\\p{N}])`, 'u').test(text.replaceAll('-', ' '))).length

it('measures recognition', async () => {
  const assets = new AsrAssets(ROOT, fetch)
  const backend = (process.env.BENCH_BACKEND as AsrBackend) ?? (['cuda', 'cpu'] as const).find((b) => assets.serverPath(b))
  const model = process.env.BENCH_MODEL ?? ['turbo', 'small', 'base'].find((m) => assets.hasModel(m))
  const server = backend && assets.serverPath(backend)
  if (!server || !model || !MODELS[model] || !assets.hasModel(model)) throw new Error(`No engine or model in ${ROOT}: install them in the app or set BENCH_ASR`)

  const file = (id: string) => [join(__dirname, 'recordings', `${id}.wav`), join(__dirname, 'audio', `${id}.wav`)].find(existsSync)
  const phrases = (JSON.parse(readFileSync(join(__dirname, 'phrases.json'), 'utf8')) as Phrase[]).filter((p) => file(p.id))
  if (!phrases.length) throw new Error('No recordings: run bench/speak.ps1 or put your own into bench/recordings')

  const vocabulary = vocabularyFor('web_pentest', DEFAULT_SETTINGS.asr.vocabulary)
  const sidecar = new WhisperSidecar({ serverPath: server, modelPath: assets.modelPath(model), threads: DEFAULT_SETTINGS.asr.threads }, fetch)
  const scores: Record<string, Score> = {}
  const lines: string[] = []
  const times: number[] = []
  await sidecar.start()
  try {
    await sidecar.transcribe(new Int16Array(16000), 'en', '')
    for (const p of phrases) {
      const r = await sidecar.transcribe(readWav(readFileSync(file(p.id)!)), p.lang, '')
      times.push(r.ms)
      const raw = stripTags(r.text)
      const fixed = applyVocabulary(raw, vocabulary)
      const s = (scores[p.lang] ??= { phrases: 0, words: 0, raw: 0, fixed: 0, terms: 0, termsRaw: 0, termsFixed: 0 })
      const want = words(p.text)
      s.phrases++
      s.words += want.length
      s.raw += errors(want, words(raw))
      s.fixed += errors(want, words(fixed))
      s.terms += p.terms.length
      s.termsRaw += hits(raw, p.terms)
      s.termsFixed += hits(fixed, p.terms)
      const wrong = errors(want, words(fixed))
      if (wrong || hits(fixed, p.terms) < p.terms.length) lines.push(`${p.id}  ${wrong} wrong  ${fixed.trim()}`)
    }
  } finally {
    sidecar.stop()
  }

  const own = existsSync(join(__dirname, 'recordings')) ? readdirSync(join(__dirname, 'recordings')).filter((f) => f.endsWith('.wav')).length : 0
  const base = join(__dirname, 'baseline.json')
  const before = existsSync(base) ? (JSON.parse(readFileSync(base, 'utf8')) as { model: string; scores: Record<string, Score> }) : null
  const table = Object.entries(scores).map(([lang, s]) => {
    const old = before?.model === model ? before.scores[lang] : undefined
    return `${lang}  words wrong ${pct(s.raw, s.words)} → ${pct(s.fixed, s.words)}   terms right ${s.termsRaw} → ${s.termsFixed} of ${s.terms}${old ? `   baseline ${pct(old.fixed, old.words)}, ${old.termsFixed} of ${old.terms}` : ''}`
  })
  times.sort((a, b) => a - b)
  console.log(
    [
      `${model} on ${backend}, ${phrases.length} phrases (${own} own recordings), median ${times[Math.floor(times.length / 2)]} ms`,
      'before → after the vocabulary step',
      ...table,
      '',
      ...lines
    ].join('\n')
  )
  if (process.env.BENCH_SAVE) {
    mkdirSync(__dirname, { recursive: true })
    writeFileSync(base, JSON.stringify({ model, backend, ownRecordings: own, scores }, null, 2) + '\n')
  }
  expect(Object.keys(scores).length).toBeGreaterThan(0)
}, 300_000)
