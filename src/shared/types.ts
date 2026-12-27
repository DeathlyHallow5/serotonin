export type Source = 'user' | 'remote'
export interface PlaybackDevice {
  id: string
  label: string
}
/** Why a selected playback device is not captured: it is gone or busy, or the capture helper itself does not work. */
export type LoopbackFailure = 'device' | HelperFailure
export type HelperFailure = 'helper_missing' | 'helper_failed' | 'helper_timeout'
// A value, not an error: an error loses everything but its text on the way through the context bridge.
export type SystemAudioStart = { label: string } | { failed: LoopbackFailure }
export interface SystemAudioMessage {
  token: string
  pcm?: ArrayBuffer
  failed?: LoopbackFailure
}
export type Lang = 'ru' | 'uk' | 'en' | 'pl'
// The interface language. It is a list of its own: Chinese has an interface but is neither recognized nor answered.
export type UiLang = 'ru' | 'uk' | 'en' | 'zh' | 'pl'

export interface TranscriptSegment {
  sessionId: string
  segmentId: string
  source: Source
  startMs: number
  endMs: number
  text: string
  isFinal: boolean
  lang: string | null
}

export type UtteranceKind = 'question' | 'follow_up' | 'statement' | 'small_talk' | 'coding_task' | 'screen_reference' | 'unknown'

export type ConvState =
  | 'idle'
  | 'listening'
  | 'partial_transcript'
  | 'question_candidate'
  | 'question_confirmed'
  | 'generating'
  | 'answer_ready'
  | 'superseded'
  | 'paused'
  | 'stopped'
  | 'error'

export type QuestionTrigger = 'auto' | 'manual' | 'hotkey' | 'typed'
export type QuestionStatus = 'candidate' | 'confirmed' | 'superseded' | 'answered' | 'dismissed'

export interface QuestionEvent {
  sessionId: string
  questionId: string
  revision: number
  source: Source
  text: string
  startMs: number
  endMs: number
  kind: UtteranceKind
  status: QuestionStatus
  supersedes: string | null
  trigger: QuestionTrigger
}

export type AnswerKind = 'say' | 'points' | 'deep' | 'screen'
export type ScreenTask = 'explain' | 'approach' | 'review'
export type AnswerStatus = 'streaming' | 'done' | 'cancelled' | 'error' | 'stale' | 'blocked'

export interface Usage {
  inputTokens: number
  outputTokens: number
  exact: boolean
}

export interface AnswerEvent {
  sessionId: string
  questionId: string
  revision: number
  answerId: string
  kind: AnswerKind
  provider: string
  model: string
  promptPreset: string
  text: string
  status: AnswerStatus
  firstTokenMs: number | null
  latencyMs: number | null
  usage: Usage | null
  usageCostUsd: number | null
  error: AppError | null
}

export type ErrorCode =
  | 'auth'
  | 'quota'
  | 'rate_limit'
  | 'server'
  | 'timeout'
  | 'network'
  | 'offline_blocked'
  | 'budget_blocked'
  | 'bad_request'
  | 'not_found'
  | 'cancelled'
  | 'unsupported'
  | 'asr_unavailable'
  | 'device_unavailable'
  | 'unknown'

export interface AppError {
  code: ErrorCode
  message: string
  detail?: string
  status?: number
  /** From a Retry-After header, already clamped by the runner. */
  retryAfterMs?: number
}

export type ProviderProtocol = 'openai' | 'anthropic' | 'gemini'
export type ProviderPreset = 'openai' | 'anthropic' | 'gemini' | 'anymodel' | 'ollama' | 'lmstudio' | 'custom'

export interface ProviderConfig {
  id: string
  label: string
  preset: ProviderPreset
  protocol: ProviderProtocol
  baseUrl: string
  hasKey: boolean
  allowFallback: boolean
  timeoutMs: number
}

export type ModelRole = 'quick_answer' | 'deep_answer' | 'vision' | 'classification' | 'post_session_summary'
export interface RoleTarget {
  providerId: string
  model: string
}
export type RoleMap = Partial<Record<ModelRole, RoleTarget | null>>

export interface ModelInfo {
  id: string
  label?: string
  vision: boolean | null
}

export interface ChatImage {
  mime: string
  base64: string
}
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
  images?: ChatImage[]
}
export interface ChatRequest {
  model: string
  messages: ChatMessage[]
  maxTokens: number
  temperature: number
}
export type StreamChunk = { type: 'text'; text: string } | { type: 'usage'; inputTokens: number; outputTokens: number }

export interface BudgetLimits {
  perSessionUsd: number | null
  perDayUsd: number | null
  requestsPerMinute: number
  maxConcurrent: number
}
export interface ModelPrice {
  inputPerMTok: number
  outputPerMTok: number
}

export type ProfilePreset = 'hr' | 'backend' | 'frontend' | 'devops' | 'qa' | 'web_pentest' | 'system_design' | 'coding' | 'meeting'
/** An interview type of the user's own; a profile refers to it by id. */
export interface InterviewType {
  id: CustomPreset
  name: string
  /** What to pay attention to in the answers. */
  hint: string
  /** Terms that speech recognition must spell right. */
  terms: string[]
}
export type CustomPreset = `custom:${string}`
export type AnswerStyle = 'short' | 'natural' | 'academic' | 'english_b2'

export interface Profile {
  id: string
  name: string
  preset: ProfilePreset | CustomPreset
  style: AnswerStyle
  notes: string
}

export interface KnowledgeDoc {
  id: string
  profileId: string
  name: string
  kind: 'cv' | 'jd' | 'notes'
  chunks: number
  createdAt: number
}

export type ShortcutResult = { ok: true } | { ok: false; reason: 'invalid' | 'busy' | 'duplicate'; other?: ShortcutAction }
export type ShortcutAction = 'toggleOverlay' | 'toggleListen' | 'answerNow' | 'snapRegion' | 'scrollUp' | 'scrollDown' | 'expand' | 'panic'

export interface OverlaySettings {
  bounds: { x: number; y: number; width: number; height: number } | null
  displayId: number | null
  opacity: number
  fontScale: number
  expanded: boolean
  theme: 'dark' | 'light'
  protect: boolean
  pinned: boolean
}

export interface Consent {
  mic: boolean
  system: boolean
  screen: boolean
  cloud: boolean
  history: boolean
  participants: boolean
  acceptedAt: number | null
}

export interface Settings {
  onboarded: boolean
  /** The guided tour of the main window was finished or skipped. */
  tourDone: boolean
  uiLang: UiLang
  answerLang: 'auto' | Lang
  offline: boolean
  autoAnswer: boolean
  asr: { backend: 'cpu' | 'cuda'; model: string; language: 'auto' | Lang; vocabulary: string[]; threads: number }
  audio: { micDeviceId: string | null; systemDeviceId: string | null; captureMic: boolean; captureSystem: boolean; endOfSpeech: EndOfSpeech }
  contextWindowMin: number
  overlay: OverlaySettings
  shortcuts: Record<ShortcutAction, string>
  history: boolean
  budget: BudgetLimits
  pricing: Record<string, ModelPrice>
  roles: RoleMap
  activeProfileId: string
  interviewTypes: InterviewType[]
  /** The practice interview: how many questions, and whether they are read aloud. */
  mock: { questions: number; speak: boolean }
  /** Once a day the app asks GitHub for the latest version. */
  updates: { check: boolean; checkedAt: number }
  consent: Consent
  window: WindowSettings
}

export interface WindowSettings {
  /** Close/minimize hides the main window to the tray instead of quitting; the session keeps running. */
  minimizeToTray: boolean
  /** Apply WDA_EXCLUDEFROMCAPTURE to the main window and region picker too, so a shared screen does not reveal them. */
  protectFromCapture: boolean
  /** Emergency stop fully quits the app (process gone) instead of only stopping capture and hiding the overlay. */
  panicQuits: boolean
}

export type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] }

export type ComponentState = 'ok' | 'off' | 'warn' | 'error' | 'busy'
/** A status text kept as a key plus values, so the main process can translate it again when the language changes. */
export interface StatusMsg {
  k: string
  v?: Record<string, string | number>
}
export interface ComponentStatus {
  state: ComponentState
  label: string
  msg?: StatusMsg
}

export interface ActiveQuestion {
  questionId: string
  revision: number
  text: string
  source: Source
  kind: UtteranceKind
  trigger: QuestionTrigger
}

export interface Candidate {
  questionId: string
  text: string
  kind: UtteranceKind
  reason: string
  /** A clear question that waits because the user is reading an answer. */
  held?: boolean
}

/** When answer-now ends the phrase being spoken: at its next short pause, at once, or not any more. */
export type CutWhen = 'pause' | 'now' | 'never'

export interface SessionCost {
  usd: number | null
  unknownPriced: number
  requests: number
}

export interface AppSnapshot {
  sessionId: string | null
  /** The session that has just ended, if it is in the history and has something to review. */
  endedSessionId: string | null
  state: ConvState
  listening: boolean
  activeQuestion: ActiveQuestion | null
  candidates: Candidate[]
  /** Candidates held while an answer is read, in the order auto-answer takes them; the answer key takes the last one. */
  waiting: string[]
  answers: Partial<Record<AnswerKind, AnswerEvent>>
  recentQuestions: { questionId: string; text: string }[]
  partial: Partial<Record<Source, string>>
  segments: TranscriptSegment[]
  status: Record<'mic' | 'system' | 'asr' | 'llm' | 'vision' | 'overlay' | 'protection' | 'network', ComponentStatus>
  cost: SessionCost
  budgetBlocked: string | null
  levels: Record<Source, number>
  /** Answer-now was pressed and waits for the phrase being spoken. */
  answerPending: boolean
  /** The practice interview that is going on; hints are off while it runs. */
  mock: MockState | null
  update: UpdateState
  notice: string | null
}

export interface DiagCheck {
  id: string
  label: string
  ok: boolean | null
  detail: string
}
export interface DiagReport {
  at: number
  checks: DiagCheck[]
}

/** unheard: the microphone was not recorded, so there is no answer to judge. */
export type RecapVerdict = 'good' | 'partial' | 'weak' | 'missed' | 'unheard'
export interface RecapItem {
  at: string
  question: string
  answer: string
  verdict: RecapVerdict
  missing: string
  better: string
}
export interface Recap {
  overview: string
  strengths: string[]
  weak: string[]
  study: { topic: string; why: string }[]
  items: RecapItem[]
  heard: boolean
  provider: string
  model: string
  createdAt: number
}
/** budget: a money limit stopped it, the user can allow the overrun. */
export type RecapResult = { ok: true; recap: Recap } | { ok: false; message: string; budget: boolean }
/** The model a long job would go to, so the user sees where the text is sent before pressing the button. */
export interface JobTarget {
  label: string
  model: string
  local: boolean
}
export interface RecapStatus {
  running: { done: number; total: number } | null
  target: JobTarget | null
}

export interface MockState {
  phase: 'thinking' | 'answering' | 'finished' | 'error'
  /** The question on screen; it stays there while the next one is being prepared. */
  question: string
  followUp: boolean
  /** Number of the main question; follow-ups keep the number of theirs. */
  n: number
  total: number
  lang: Lang
  /** Start of the answer on the session clock: what was said before it belongs to earlier questions. */
  sinceMs: number
  error: { message: string; budget: boolean } | null
}

export interface Brief {
  overview: string
  questions: { question: string; why: string; hint: string }[]
  gaps: { topic: string; advice: string }[]
  strengths: string[]
  ask: string[]
  /** Documents it was made from: when they change, the brief is out of date. */
  docIds: string[]
  model: string
  createdAt: number
}
export interface BriefStatus {
  brief: Brief | null
  running: boolean
  target: JobTarget | null
  hasJob: boolean
  hasCv: boolean
  stale: boolean
}
export type BriefResult = { ok: true; brief: Brief } | { ok: false; message: string; budget: boolean }

export type CardGrade = 'again' | 'hard' | 'good'
export interface Card {
  id: string
  question: string
  better: string
  missing: string
  sessionId: string
  sessionTitle: string
  box: number
  dueAt: number
}
export interface CardDeck {
  due: Card[]
  total: number
  /** Answered well often enough to come back only once a month. */
  known: number
  nextAt: number | null
}

export interface ProgressRow {
  sessionId: string
  title: string
  startedAt: number
  good: number
  partial: number
  weak: number
  missed: number
}
export interface ProgressReport {
  overview: string
  repeating: { topic: string; advice: string }[]
  improved: string[]
  next: string[]
  sessionIds: string[]
  model: string
  createdAt: number
}
export interface ProgressStatus {
  rows: ProgressRow[]
  report: ProgressReport | null
  stale: boolean
  running: boolean
  target: JobTarget | null
}
export type ProgressResult = { ok: true; report: ProgressReport } | { ok: false; message: string; budget: boolean }

export type UpdateState =
  | { state: 'idle' | 'checking' | 'none' }
  | { state: 'available'; version: string; url: string; canInstall: boolean }
  | { state: 'downloading'; version: string; received: number; total: number }
  | { state: 'ready'; version: string }
  | { state: 'error'; message: string; version?: string }

export interface CheckResult {
  ok: boolean | null
  detail: string
}

export interface SessionSummary {
  id: string
  startedAt: number
  endedAt: number | null
  status: 'active' | 'ended' | 'interrupted'
  title: string
  questions: number
}

export interface ResumableSession {
  id: string
  title: string
  startedAt: number
  endedAt: number | null
  mode: SessionMode
  interrupted: boolean
  segments: number
}

export interface AsrStatus {
  binary: boolean
  model: string
  modelPresent: boolean
  running: boolean
  lastLatencyMs: number | null
  download: { name: string; received: number; total: number } | null
  error: string | null
}

export interface AsrPreflightIssue {
  id: 'vcredist' | 'avx' | 'port' | 'server'
  fatal: boolean
  message: string
}

/** blocked: a check failed before the large model download, nothing more was downloaded; `force` skips the checks. */
export type AsrInstallResult = { ok: true; running: boolean; warnings: AsrPreflightIssue[] } | { ok: false; blocked: AsrPreflightIssue[] }

/** How much silence ends a phrase: reliable — 700 ms (the original behaviour), fast — 400 ms. */
export type EndOfSpeech = 'reliable' | 'fast'

export type SessionMode = 'practice' | 'live' | 'meeting'
export interface SessionStartOptions {
  mode: SessionMode | 'mock'
}

export interface OutgoingPreview {
  recipients: { label: string; baseUrl: string; local: boolean }[]
  items: string[]
}
