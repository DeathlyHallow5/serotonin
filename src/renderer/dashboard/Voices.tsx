import { useEffect, useRef } from 'react'
import { drawVoices, loudness, type VoiceState } from '../lib/voiceField'

const REST: VoiceState = { remote: 0, user: 0, answering: false, still: false }

/**
 * Two voices on the left, one answer on the right. It moves with the real sound levels. The loop runs only while this window
 * is in front: during a call the CPU belongs to speech recognition, and a frame per level update is enough then.
 */
export function Voices({ threads = 22, knot = 0.72, state = REST, className = '' }: { threads?: number; knot?: number; state?: VoiceState; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const want = useRef({ threads, knot, state })
  want.current = { threads, knot, state }
  const frame = useRef<() => void>(() => {})

  useEffect(() => {
    const el = ref.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    const shown = { remote: 0, user: 0, knot: want.current.knot }
    const pointer = { x: 0, y: 0, force: 0, over: false }
    let colors = { remote: '', user: '', answer: '' }
    let size = { w: 0, h: 0 }
    let raf = 0
    let clock = 4
    let last = 0

    const readColors = () => {
      const css = getComputedStyle(el)
      colors = { remote: css.getPropertyValue('--remote').trim(), user: css.getPropertyValue('--me').trim(), answer: css.getPropertyValue('--answer').trim() }
    }
    const paint = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016)
      last = now
      const { threads, knot, state } = want.current
      const still = calm.matches
      const ease = still ? 1 : 1 - Math.exp(-dt * 9)
      shown.remote += (loudness(state.remote) - shown.remote) * ease
      shown.user += (loudness(state.user) - shown.user) * ease
      shown.knot += (knot - shown.knot) * (still ? 1 : 1 - Math.exp(-dt * 3.5))
      pointer.force += ((pointer.over ? 1 : 0) - pointer.force) * ease
      if (!still && !state.still) clock += dt * (1 + 1.6 * Math.max(shown.remote, shown.user))
      drawVoices(ctx, size.w, size.h, clock, {
        threads,
        knot: shown.knot,
        state: { ...state, remote: shown.remote, user: shown.user, answering: state.answering && !still },
        colors,
        pointer: still ? null : pointer
      })
    }
    const loop = (now: number) => {
      paint(now)
      raf = requestAnimationFrame(loop)
    }
    const run = () => {
      cancelAnimationFrame(raf)
      last = 0
      if (document.hasFocus() && !document.hidden && !calm.matches) raf = requestAnimationFrame(loop)
      else paint(performance.now())
    }
    // A running loop paints anyway.
    frame.current = () => {
      if (!document.hasFocus() || calm.matches) paint(performance.now())
    }

    const resize = new ResizeObserver(() => {
      const box = el.getBoundingClientRect()
      const ratio = Math.min(2, devicePixelRatio || 1)
      size = { w: box.width, h: box.height }
      el.width = Math.round(box.width * ratio)
      el.height = Math.round(box.height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      paint(performance.now())
    })
    const theme = new MutationObserver(() => {
      readColors()
      frame.current()
    })
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect()
      pointer.x = e.clientX - box.left
      pointer.y = e.clientY - box.top
      pointer.over = true
    }
    const leave = () => (pointer.over = false)
    readColors()
    resize.observe(el)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    window.addEventListener('focus', run)
    window.addEventListener('blur', run)
    document.addEventListener('visibilitychange', run)
    calm.addEventListener('change', run)
    run()
    return () => {
      cancelAnimationFrame(raf)
      frame.current = () => {}
      resize.disconnect()
      theme.disconnect()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      window.removeEventListener('focus', run)
      window.removeEventListener('blur', run)
      document.removeEventListener('visibilitychange', run)
      calm.removeEventListener('change', run)
    }
  }, [])

  useEffect(() => frame.current(), [state.remote, state.user, state.answering, state.still, knot])

  return <canvas ref={ref} className={`voices ${className}`} aria-hidden="true" />
}
