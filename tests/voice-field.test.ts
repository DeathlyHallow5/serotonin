import { describe, expect, it } from 'vitest'
import { loudness, threadAt } from '../src/renderer/lib/voiceField'

describe('voice drawing', () => {
  it('lies on one line behind the knot, however loud it is', () => {
    for (let i = 0; i < 22; i++) for (const x of [0.72, 0.9, 1]) expect(threadAt(i, 22, x, 3.3, 0.72, 1)).toBe(0)
  })

  it('stays inside the strip and joins the line without a step', () => {
    for (let i = 0; i < 12; i++) {
      for (let x = 0; x <= 1; x += 0.01) expect(Math.abs(threadAt(i, 12, x, 7, 0.6, 1))).toBeLessThanOrEqual(1)
      expect(Math.abs(threadAt(i, 12, 0.599, 7, 0.6, 1))).toBeLessThan(0.01)
    }
  })

  it('moves more for a loud voice than for silence', () => {
    const swing = (voice: number) => {
      let sum = 0
      for (let t = 0; t < 20; t += 0.1) sum += Math.abs(threadAt(5, 11, 0.1, t, 0.6, voice))
      return sum
    }
    expect(swing(1)).toBeGreaterThan(swing(0) * 1.3)
    expect(loudness(0)).toBe(0)
    expect(loudness(0.02)).toBeGreaterThan(0.2)
    expect(loudness(9)).toBe(1)
  })
})
