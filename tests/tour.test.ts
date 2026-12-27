import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { fit, place, visible, type Box } from '../src/renderer/lib/tourPlace'
import { DEFAULT_SETTINGS, deepMerge } from '../src/main/storage/settings'

const DIR = join(__dirname, '../src/renderer/dashboard')
const TOP = 40
const card = { w: 400, h: 210 }

function apart(p: { x: number; y: number }, t: Box): boolean {
  return p.x >= t.x + t.w || p.x + card.w <= t.x || p.y >= t.y + t.h || p.y + card.h <= t.y
}

describe('guided tour', () => {
  it('shows only places that exist', () => {
    const tour = readFileSync(join(DIR, 'Tour.tsx'), 'utf8')
    const targets = [...tour.matchAll(/target: '([\w-]+)'/g)].map((m) => m[1])
    expect(targets.length).toBeGreaterThan(6)
    const pages = readdirSync(DIR)
      .filter((f) => f.endsWith('.tsx') && f !== 'Tour.tsx')
      .map((f) => readFileSync(join(DIR, f), 'utf8'))
      .join('\n')
    const nav = [...pages.matchAll(/\['(\w+)', t\('/g)].map((m) => `nav-${m[1]}`)
    for (const x of targets) expect(pages.includes(`data-tour="${x}"`) || nav.includes(x), x).toBe(true)
  })

  it.each([
    [880, 600],
    [1180, 780],
    [2560, 1370]
  ])('keeps the card on screen and beside the target at %ix%i', (w, h) => {
    const targets: Box[] = [
      { x: 12, y: 60, w: 190, h: 40 },
      { x: 12, y: h - 90, w: 190, h: 40 },
      { x: w - 200, y: 250, w: 170, h: 48 },
      { x: 240, y: 70, w: w - 280, h: 120 },
      { x: 240, y: h - 200, w: w - 280, h: 160 }
    ]
    for (const t of targets) {
      const p = place(t, card, { w, h }, TOP)
      expect(p.arrow).toMatch(/^M[\d. ]+C/)
      expect(p.x).toBeGreaterThanOrEqual(0)
      expect(p.y).toBeGreaterThanOrEqual(TOP)
      expect(p.x + card.w).toBeLessThanOrEqual(w)
      expect(p.y + card.h).toBeLessThanOrEqual(h)
      expect(apart(p, t)).toBe(true)
    }
  })

  it('stands in the middle without a target and in the corner when there is no room', () => {
    expect(place(null, card, { w: 1000, h: 800 }, TOP)).toEqual({ x: 300, y: 295, arrow: null })
    expect(place({ x: 0, y: 40, w: 1000, h: 760 }, card, { w: 1000, h: 800 }, TOP)).toEqual({ x: 584, y: 574, arrow: null })
  })

  it('frames only the top of a target that leaves no room for the card', () => {
    const view = { w: 880, h: 600 }
    const tall = { x: 242, y: 58, w: 602, h: 512 }
    const cut = fit(tall, card, view, TOP)!
    expect(cut).toEqual({ ...tall, h: 286 })
    expect(place(cut, card, view, TOP).arrow).not.toBeNull()
    const small = { x: 12, y: 60, w: 190, h: 40 }
    expect(fit(small, card, view, TOP)).toBe(small)
  })

  it('cuts the frame at the window and drops a target that is off screen', () => {
    expect(visible({ x: 100, y: 700, w: 300, h: 500 }, { w: 1000, h: 800 }, TOP)).toEqual({ x: 94, y: 694, w: 312, h: 104 })
    expect(visible({ x: 100, y: 900, w: 300, h: 50 }, { w: 1000, h: 800 }, TOP)).toBeNull()
  })

  it('is offered once to people who set the app up before it existed', () => {
    expect(deepMerge(DEFAULT_SETTINGS, { onboarded: true }).tourDone).toBe(false)
  })
})
