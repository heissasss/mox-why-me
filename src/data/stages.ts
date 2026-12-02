import type { Progress } from '../domain/journey'

/** Этапы повторяют процесс «Как мы работаем» с mox-studio.ru. */
export const STAGES: { n: string; to: string; mox: string; key?: keyof Progress }[] = [
  { n: '01', to: '/01', mox: 'Погружаемся', key: 'role' },
  { n: '02', to: '/02', mox: 'Исследуем', key: 'cases' },
  { n: '03', to: '/03', mox: 'Гипотезы', key: 'tickets' },
  { n: '04', to: '/04', mox: 'Воплощаем', key: 'plan' },
  { n: '05', to: '/05', mox: 'Запускаем' },
]
