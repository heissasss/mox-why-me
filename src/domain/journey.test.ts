import { describe, expect, it } from 'vitest'
import { CASES } from '../data/cases'
import { INITIATIVES } from '../data/initiatives'
import { TICKETS } from '../data/tickets'
import {
  ALLOC_TOTAL,
  BASE_METRIC,
  EMPTY_JOURNEY,
  buildPlan,
  computeMetrics,
  decodeJourney,
  encodeJourney,
  linksDone,
  matches,
  rankReasons,
  setAllocation,
  verdict,
  type JourneyState,
} from './journey'

const fullJourney = (): JourneyState => ({
  role: 'lead',
  opened: CASES.map((c) => c.id),
  answers: Object.fromEntries(TICKETS.map((t) => [t.id, t.denisChoice])),
  alloc: { impact: 40, research: 30, prototypes: 30 },
})

describe('computeMetrics', () => {
  it('starts every axis at the base value', () => {
    const m = computeMetrics(EMPTY_JOURNEY)
    expect(Object.values(m).every((v) => v === BASE_METRIC)).toBe(true)
  })

  it('opening a case adds its evidence', () => {
    const c = CASES[0]
    const m = computeMetrics({ ...EMPTY_JOURNEY, opened: [c.id] })
    expect(m.business).toBe(BASE_METRIC + (c.delta.business ?? 0))
  })

  it('never goes above 100', () => {
    const m = computeMetrics(fullJourney())
    expect(Math.max(...Object.values(m))).toBeLessThanOrEqual(100)
  })
})

describe('setAllocation', () => {
  it('snaps to step and never exceeds the total budget', () => {
    let a = setAllocation({}, 'impact', 73)
    expect(a.impact).toBe(70)
    a = setAllocation(a, 'research', 90)
    expect(a.research).toBe(ALLOC_TOTAL - 70)
  })
})

describe('progress and verdict', () => {
  it('holds the rating until every stage is done', () => {
    expect(verdict(EMPTY_JOURNEY).code).toBe('HOLD')
    expect(linksDone(EMPTY_JOURNEY)).toBe(0)
  })

  it('a full journey closes all four links and gets a positive rating', () => {
    const s = fullJourney()
    expect(linksDone(s)).toBe(4)
    expect(verdict(s).code).toMatch(/HIRE/)
  })
})

describe('rankReasons', () => {
  it('role weights change the order', () => {
    const m = { business: 60, quality: 60, ai: 50, delivery: 50, fit: 50 }
    expect(rankReasons(m, 'lead')[0].metric).toBe('quality')
    expect(rankReasons(m, 'founder')[0].metric).toBe('business')
  })
})

describe('matches', () => {
  it('counts answers equal to Denis choice', () => {
    const t = TICKETS[0]
    const other = t.options.find((o) => o.id !== t.denisChoice)!.id
    expect(matches({ ...EMPTY_JOURNEY, answers: { [t.id]: other } })).toEqual({ same: 0, answered: 1 })
    expect(matches(fullJourney()).same).toBe(TICKETS.length)
  })
})

describe('buildPlan', () => {
  it('orders initiatives by points and drops weak ones', () => {
    const plan = buildPlan({ impact: 10, research: 60, prototypes: 30 })
    expect(plan).toHaveLength(3)
    expect(plan[0].items.map((i) => i.initiative.id)).toEqual(['research', 'prototypes'])
    expect(plan[2].items[0].text).toBe(INITIATIVES.find((i) => i.id === 'research')!.milestones[2])
  })
})

describe('share link codec', () => {
  it('round-trips a journey, including Cyrillic-safe encoding', () => {
    const s = fullJourney()
    expect(decodeJourney(encodeJourney(s))).toEqual(s)
  })

  it('rejects garbage and drops unknown ids', () => {
    expect(decodeJourney('%%%not-base64')).toBeNull()
    const forged = encodeJourney({ role: 'lead', opened: ['nope', CASES[0].id], answers: { x: 'y' }, alloc: { impact: 500 } })
    expect(decodeJourney(forged)).toEqual({ role: 'lead', opened: [CASES[0].id], answers: {}, alloc: { impact: 100 } })
  })
})
