import type { MetricKey } from './types'

export const METRIC_LABELS: Record<MetricKey, string> = {
  business: 'Бизнес-контекст',
  quality: 'Проверка',
  ai: 'AI-first',
  delivery: 'Релиз',
  fit: 'Синергия с MOX',
}

/** Короткие подписи для радара — длинные обрезаются на узкой карточке. */
export const METRIC_SHORT: Record<MetricKey, string> = {
  business: 'Бизнес',
  quality: 'Проверка',
  ai: 'AI',
  delivery: 'Релиз',
  fit: 'Синергия',
}
