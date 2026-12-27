export interface Box {
  x: number
  y: number
  w: number
  h: number
}
export interface Place {
  x: number
  y: number
  /** From the card to the shown place; null when there was no room beside it. */
  arrow: string | null
}

const MARGIN = 16
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))

/** The part of the target that is on screen, below the title bar. */
export function visible(r: Box, view: { w: number; h: number }, top: number, pad = 6): Box | null {
  const x = clamp(r.x - pad, 2, view.w)
  const y = clamp(r.y - pad, top + 2, view.h)
  const w = clamp(r.x + r.w + pad, 0, view.w - 2) - x
  const h = clamp(r.y + r.h + pad, 0, view.h - 2) - y
  return w > 8 && h > 8 ? { x, y, w, h } : null
}

/** A target as tall as the window leaves no room for the card, so only its top part is framed. */
export function fit(hole: Box | null, card: { w: number; h: number }, view: { w: number; h: number }, top: number): Box | null {
  if (!hole || place(hole, card, view, top).arrow) return hole
  const h = view.h - card.h - 30 - MARGIN - hole.y
  return h >= 60 && h < hole.h ? { ...hole, h } : hole
}

/** Puts the card beside the target where it fits: a small target reads best from the side, a wide one from below. */
export function place(target: Box | null, card: { w: number; h: number }, view: { w: number; h: number }, top: number): Place {
  const maxX = Math.max(MARGIN, view.w - card.w - MARGIN)
  const maxY = Math.max(top + MARGIN, view.h - card.h - MARGIN)
  if (!target) return { x: clamp((view.w - card.w) / 2, MARGIN, maxX), y: clamp((view.h - card.h) / 2, top + MARGIN, maxY), arrow: null }
  const cx = target.x + target.w / 2
  const cy = target.y + target.h / 2
  const order = target.w < 320 ? (['right', 'left', 'below', 'above'] as const) : (['below', 'above', 'right', 'left'] as const)
  for (const gap of [60, 30])
    for (const side of order) {
      const room = {
        right: view.w - (target.x + target.w) - card.w,
        left: target.x - card.w,
        below: view.h - (target.y + target.h) - card.h,
        above: target.y - top - card.h
      }[side]
      if (room < gap + MARGIN) continue
      const tip = 6
      const bend = gap * 0.6
      if (side === 'below' || side === 'above') {
        const x = clamp(cx - card.w / 2, MARGIN, maxX)
        const down = side === 'below'
        const y = down ? target.y + target.h + gap : target.y - gap - card.h
        const sx = x + card.w * 0.3
        const sy = down ? y : y + card.h
        const ey = down ? target.y + target.h + tip : target.y - tip
        const k = down ? 1 : -1
        return { x, y, arrow: `M${sx} ${sy}C${sx} ${sy - k * bend} ${cx} ${ey + k * bend} ${cx} ${ey}` }
      }
      const y = clamp(cy - card.h / 2, top + MARGIN, maxY)
      const right = side === 'right'
      const x = right ? target.x + target.w + gap : target.x - gap - card.w
      const sy = y + card.h * 0.3
      const sx = right ? x : x + card.w
      const ex = right ? target.x + target.w + tip : target.x - tip
      const k = right ? 1 : -1
      return { x, y, arrow: `M${sx} ${sy}C${sx - k * bend} ${sy} ${ex + k * bend} ${cy} ${ex} ${cy}` }
    }
  return { x: maxX, y: maxY, arrow: null }
}
