/** What the drawing shows: how loud each side is, and whether an answer is being written. */
export interface VoiceState {
  remote: number
  user: number
  answering: boolean
  /** Paused or no sound at all: the threads rest. */
  still: boolean
}

interface Colors {
  remote: string
  user: string
  answer: string
}

/** 0 before `a`, 1 after `b`, smooth between them. */
export function ramp(a: number, b: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Loudness as the ear takes it: a quiet voice must be visible, a shout must not leave the strip. */
export function loudness(rms: number): number {
  return Math.min(1, Math.sqrt(Math.max(0, rms)) * 2.2)
}

/**
 * The height of one thread, from −1 to 1. On the left every thread goes its own way; behind `knot` all of them lie on one
 * line, which is the answer. `t` is in seconds, `voice` is the loudness of the thread's side.
 */
export function threadAt(i: number, count: number, x: number, t: number, knot: number, voice: number): number {
  const loose = 1 - ramp(knot * 0.35, knot, x)
  if (loose === 0) return 0
  const seat = count > 1 ? (i / (count - 1)) * 2 - 1 : 0
  const own = i * 1.7
  const wave = Math.sin(x * 9 + t * 0.55 + own) * 0.5 + Math.sin(x * 21 - t * 0.9 + own * 2.3) * 0.3 + Math.sin(x * 47 + t * 3.1 + own * 0.7) * 0.2 * (0.25 + voice * 2)
  return Math.max(-1, Math.min(1, loose * (seat * 0.42 + wave * (0.34 + voice * 0.5))))
}

const STEP = 7

export function drawVoices(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  o: { threads: number; knot: number; state: VoiceState; colors: Colors; pointer: { x: number; y: number; force: number } | null }
): void {
  ctx.clearRect(0, 0, w, h)
  // A whole pixel: otherwise the stacked threads look thicker than the line they become.
  const mid = Math.round(h / 2)
  const reach = mid - 3
  const { state, colors, knot } = o
  ctx.lineWidth = 1.25
  ctx.lineJoin = 'round'
  const paint = (own: string) => {
    const g = ctx.createLinearGradient(0, 0, w, 0)
    g.addColorStop(0, own)
    g.addColorStop(Math.min(0.98, knot * 0.6), own)
    g.addColorStop(Math.min(1, knot), colors.answer)
    return g
  }
  const sides = [
    { color: paint(colors.remote), voice: state.remote },
    { color: paint(colors.user), voice: state.user }
  ]
  const end = Math.min(w, knot * w)
  for (let i = 0; i < o.threads; i++) {
    const side = sides[i % 2]
    ctx.strokeStyle = side.color
    ctx.globalAlpha = 0.4 + 0.5 * side.voice
    ctx.beginPath()
    for (let px = 0; px < end + STEP; px += STEP) {
      let y = mid + threadAt(i, o.threads, px / w, t, knot, side.voice) * reach
      const p = o.pointer
      if (p && p.force > 0.01) {
        // The pointer parts the threads the way a finger parts strings.
        const near = Math.exp(-((px - p.x) ** 2) / 5200) * p.force * (1 - ramp(knot * 0.7, knot, px / w))
        y += (y >= p.y ? 1 : -1) * near * 26 * Math.exp(-Math.abs(y - p.y) / 40)
      }
      if (px === 0) ctx.moveTo(px, y)
      else ctx.lineTo(px, y)
    }
    ctx.stroke()
  }
  ctx.globalAlpha = 1
  ctx.strokeStyle = colors.answer
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(knot * w, mid)
  ctx.lineTo(w, mid)
  ctx.stroke()
  if (state.answering) {
    // The answer being written runs along its line.
    ctx.fillStyle = colors.answer
    const from = knot * w
    for (let k = 0; k < 3; k++) {
      const x = from + ((t * 0.45 + k / 3) % 1) * (w - from)
      ctx.beginPath()
      ctx.arc(x, mid, 3.5, 0, Math.PI * 2)
      ctx.fill()
    }
  }
}
