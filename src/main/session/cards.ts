import type { Card, CardDeck, CardGrade } from '@shared/types'
import { createHash } from 'node:crypto'
import type { Db } from '../storage/db'

/** Days until a card comes back, by how many times in a row it was remembered. */
const INTERVALS = [0, 1, 3, 7, 16, 35]
const KNOWN_BOX = 4
/** About five minutes. */
export const DAILY = 10

function cardId(question: string): string {
  const same = question
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
  return createHash('sha256').update(same).digest('hex').slice(0, 24)
}

/** The start of the day, so a card reviewed late in the evening is due the next morning. */
function dayStart(now: number, plusDays: number): number {
  const d = new Date(now)
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + plusDays)
  return d.getTime()
}

/** Cards are the weak answers of all recaps; only the repetition schedule is stored, so a deleted session takes its cards along. */
export class Cards {
  constructor(
    private db: Db,
    private now: () => number
  ) {}

  private all(): Card[] {
    const states = this.db.cardStates()
    const cards = new Map<string, Card>()
    for (const h of this.db.recapHistory()) {
      for (const x of h.recap.items) {
        const id = cardId(x.question)
        // A later good answer to the same question means there is nothing left to repeat.
        if (x.verdict === 'good') cards.delete(id)
        if (!['partial', 'weak', 'missed'].includes(x.verdict) || !x.better) continue
        const st = states.get(id)
        cards.set(id, {
          id,
          question: x.question,
          better: x.better,
          missing: x.missing,
          sessionId: h.sessionId,
          sessionTitle: h.title,
          box: st?.box ?? 0,
          dueAt: st?.dueAt ?? 0
        })
      }
    }
    return [...cards.values()].filter((c) => !states.get(c.id)?.hidden)
  }

  deck(): CardDeck {
    const all = this.all()
    const now = this.now()
    const due = all.filter((c) => c.dueAt <= now).sort((a, b) => a.box - b.box || a.dueAt - b.dueAt)
    const later = all.filter((c) => c.dueAt > now).map((c) => c.dueAt)
    return {
      due: due.slice(0, DAILY),
      total: all.length,
      known: all.filter((c) => c.box >= KNOWN_BOX).length,
      nextAt: later.length ? Math.min(...later) : null
    }
  }

  grade(id: string, grade: CardGrade): void {
    const card = this.all().find((c) => c.id === id)
    if (!card) return
    const box = grade === 'good' ? Math.min(card.box + 1, INTERVALS.length - 1) : grade === 'hard' ? Math.max(1, card.box) : 0
    // «Again» stays due today, «hard» comes back tomorrow whatever its box.
    const days = grade === 'hard' ? 1 : INTERVALS[box]
    this.db.saveCardState(id, box, days ? dayStart(this.now(), days) : this.now(), false)
  }

  hide(id: string): void {
    const st = this.db.cardStates().get(id)
    this.db.saveCardState(id, st?.box ?? 0, st?.dueAt ?? 0, true)
  }
}
