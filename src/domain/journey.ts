/**
 * Чистая доменная логика: из действий посетителя — метрики, рейтинг, причины, план.
 * Никакого React здесь нет — поэтому всё покрыто юнит-тестами.
 */
import { CASES } from '../data/cases'
import { INITIATIVES } from '../data/initiatives'
import { REASONS } from '../data/reasons'
import { ROLES } from '../data/roles'
import { TICKETS } from '../data/tickets'
import { METRIC_KEYS, type Delta, type Initiative, type MetricKey, type Metrics, type Reason, type RoleId } from '../data/types'

export interface JourneyState {
  role: RoleId | null
  opened: string[]
  answers: Record<string, string>
  alloc: Record<string, number>
}

export const EMPTY_JOURNEY: JourneyState = { role: null, opened: [], answers: {}, alloc: {} }

export const BASE_METRIC = 20
export const MIN_CASES = 3
export const ALLOC_TOTAL = 100
export const ALLOC_STEP = 10

const clamp = (v: number, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, v))

function addDelta(target: Metrics, delta: Delta, k = 1) {
  for (const key of METRIC_KEYS) target[key] += (delta[key] ?? 0) * k
}

export function computeMetrics(s: JourneyState): Metrics {
  const m = Object.fromEntries(METRIC_KEYS.map((k) => [k, BASE_METRIC])) as Metrics

  for (const c of CASES) if (s.opened.includes(c.id)) addDelta(m, c.delta)
  for (const t of TICKETS) if (s.answers[t.id]) addDelta(m, t.delta)

  // План для студии: каждые 10 очков инициативы дают +1 к её оси, полный план — +10 к «синергии».
  const total = allocTotal(s.alloc)
  for (const i of INITIATIVES) m[i.metric] += (s.alloc[i.id] ?? 0) / ALLOC_STEP
  m.fit += Math.round((total / ALLOC_TOTAL) * 10)

  for (const key of METRIC_KEYS) m[key] = clamp(Math.round(m[key]))
  return m
}

export function allocTotal(alloc: Record<string, number>): number {
  return Object.values(alloc).reduce((a, b) => a + b, 0)
}

/** Можно ли поставить инициативе value, не превысив общий бюджет. */
export function setAllocation(alloc: Record<string, number>, id: string, value: number): Record<string, number> {
  const others = allocTotal(alloc) - (alloc[id] ?? 0)
  const snapped = Math.round(value / ALLOC_STEP) * ALLOC_STEP
  return { ...alloc, [id]: clamp(snapped, 0, ALLOC_TOTAL - others) }
}

export function roleWeight(role: RoleId | null, key: MetricKey): number {
  return ROLES.find((r) => r.id === role)?.weights[key] ?? 1
}

/** Итоговый балл 0–100: среднее по осям с весами роли. */
export function score(metrics: Metrics, role: RoleId | null): number {
  let sum = 0
  let weights = 0
  for (const key of METRIC_KEYS) {
    const w = roleWeight(role, key)
    sum += metrics[key] * w
    weights += w
  }
  return Math.round(sum / weights)
}

export interface Progress {
  role: boolean
  cases: boolean
  tickets: boolean
  plan: boolean
}

export function progress(s: JourneyState): Progress {
  return {
    role: s.role !== null,
    cases: s.opened.length >= MIN_CASES,
    tickets: TICKETS.every((t) => s.answers[t.id]),
    plan: allocTotal(s.alloc) === ALLOC_TOTAL,
  }
}

export function linksDone(s: JourneyState): number {
  return Object.values(progress(s)).filter(Boolean).length
}

export type Verdict = { code: 'STRONG HIRE' | 'HIRE' | 'HOLD'; note: string }

export function verdict(s: JourneyState): Verdict {
  const p = progress(s)
  const complete = Object.values(p).every(Boolean)
  const value = score(computeMetrics(s), s.role)
  if (!complete) return { code: 'HOLD', note: 'Данных пока мало: пройдите все этапы — модель не ставит оценку на ощущениях.' }
  if (value >= 65) return { code: 'STRONG HIRE', note: 'Все пять звеньев на месте, цепь замкнулась.' }
  return { code: 'HIRE', note: 'Цепь замкнулась, но часть кейсов осталась неоткрытой — там ещё есть аргументы.' }
}

export function rankReasons(metrics: Metrics, role: RoleId | null): Reason[] {
  return [...REASONS].sort((a, b) => metrics[b.metric] * roleWeight(role, b.metric) - metrics[a.metric] * roleWeight(role, a.metric))
}

/** Сколько раз ожидания посетителя совпали с тем, как поступает Денис. */
export function matches(s: JourneyState): { same: number; answered: number } {
  const answered = TICKETS.filter((t) => s.answers[t.id])
  return { same: answered.filter((t) => s.answers[t.id] === t.denisChoice).length, answered: answered.length }
}

export interface PlanColumn {
  day: 30 | 60 | 90
  items: { initiative: Initiative; text: string }[]
}

/** План 30/60/90: инициативы по убыванию очков; слабые (<20) не попадают в план. */
export function buildPlan(alloc: Record<string, number>): PlanColumn[] {
  const chosen = INITIATIVES.filter((i) => (alloc[i.id] ?? 0) >= 20).sort((a, b) => (alloc[b.id] ?? 0) - (alloc[a.id] ?? 0))
  return ([30, 60, 90] as const).map((day, idx) => ({
    day,
    items: chosen.map((initiative) => ({ initiative, text: initiative.milestones[idx] })),
  }))
}

// ---------- Шеринг: состояние кодируется в URL, без сервера ----------

type Packed = { r: RoleId | null; o: string[]; a: Record<string, string>; l: Record<string, number> }

export function encodeJourney(s: JourneyState): string {
  const packed: Packed = { r: s.role, o: s.opened, a: s.answers, l: s.alloc }
  const bytes = new TextEncoder().encode(JSON.stringify(packed))
  let bin = ''
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

const knownCase = new Set(CASES.map((c) => c.id))
const knownTicket = new Map(TICKETS.map((t) => [t.id, new Set(t.options.map((o) => o.id))]))
const knownInit = new Set(INITIATIVES.map((i) => i.id))
const knownRole = new Set<string>(ROLES.map((r) => r.id))

/** Разбирает и валидирует строку из URL. Любой мусор → null. */
export function decodeJourney(code: string): JourneyState | null {
  try {
    const bin = atob(code.replace(/-/g, '+').replace(/_/g, '/'))
    const json = new TextDecoder().decode(Uint8Array.from(bin, (ch) => ch.charCodeAt(0)))
    const p = JSON.parse(json) as Partial<Packed>
    const role = p.r && knownRole.has(p.r) ? p.r : null
    const opened = Array.isArray(p.o) ? p.o.filter((id) => knownCase.has(id)) : []
    const answers: Record<string, string> = {}
    for (const [t, o] of Object.entries(p.a ?? {})) if (knownTicket.get(t)?.has(o)) answers[t] = o
    let alloc: Record<string, number> = {}
    for (const [i, v] of Object.entries(p.l ?? {})) if (knownInit.has(i) && typeof v === 'number') alloc = setAllocation(alloc, i, v)
    return { role, opened, answers, alloc }
  } catch {
    return null
  }
}
