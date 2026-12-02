/** Пять осей «портфеля» — по ним считается итог и ранжируются причины. */
export const METRIC_KEYS = ['business', 'quality', 'ai', 'delivery', 'fit'] as const
export type MetricKey = (typeof METRIC_KEYS)[number]
export type Metrics = Record<MetricKey, number>
export type Delta = Partial<Metrics>

export type RoleId = 'lead' | 'founder' | 'hr'

export interface Role {
  id: RoleId
  title: string
  subtitle: string
  question: string
  /** Множители важности осей для этой роли. */
  weights: Partial<Record<MetricKey, number>>
}

export interface CaseStudy {
  id: string
  title: string
  client: string
  tags: string[]
  /** Картинка из репозитория или крупная цифра вместо неё. */
  image?: string
  stat?: { from: string; to: string; caption: string }
  task: string
  done: string[]
  result: string[]
  aiRole: string
  link?: string
  delta: Delta
}

export interface TicketOption {
  id: string
  label: string
}

export interface Ticket {
  id: string
  from: string
  title: string
  body: string
  options: TicketOption[]
  /** Какой вариант выбирает Денис. */
  denisChoice: string
  story: string
  proof: string
  delta: Delta
}

export interface Initiative {
  id: string
  title: string
  pitch: string
  /** Шаг процесса MOX, который усиливает инициатива. */
  moxStep: string
  milestones: [string, string, string]
  metric: MetricKey
}

export interface Reason {
  id: string
  metric: MetricKey
  title: string
  short: string
  text: string
}
