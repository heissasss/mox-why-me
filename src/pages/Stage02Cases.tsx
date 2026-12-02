import clsx from 'clsx'
import { useState } from 'react'
import { CaseDialog } from '../components/CaseDialog'
import { CaseVisual } from '../components/CaseVisual'
import { Stage } from '../components/JourneyLayout'
import { Tag } from '../components/ui'
import { CASES } from '../data/cases'
import type { CaseStudy } from '../data/types'
import { MIN_CASES } from '../domain/journey'
import { useJourney } from '../store/journey'

export function Stage02Cases() {
  const opened = useJourney((s) => s.opened)
  const openCase = useJourney((s) => s.openCase)
  const [current, setCurrent] = useState<CaseStudy | null>(null)

  const open = (c: CaseStudy) => {
    openCase(c.id)
    setCurrent(c)
  }

  return (
    <Stage
      n="02"
      title={<>Свежие кейсы</>}
      lead={`«Без цифр и данных никуда» — это с вашего сайта. Откройте минимум ${MIN_CASES} кейса: каждый добавляет доказательства в портфель справа.`}
      next={{ to: '/03', label: 'К гипотезам', ready: opened.length >= MIN_CASES, hint: `Открыто ${opened.length} из ${MIN_CASES}` }}
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {CASES.map((c) => {
          const seen = opened.includes(c.id)
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => open(c)}
                className="group flex h-full w-full flex-col rounded-[var(--radius-card)] bg-card p-3 text-left transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-25px_rgba(0,0,0,.35)]"
              >
                <CaseVisual item={c} />
                <div className="flex flex-1 flex-col p-3 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.14em] text-muted">
                      <span className={clsx('grid size-5 place-items-center rounded-full border text-[10px]', seen ? 'border-coral bg-coral text-white' : 'border-line')}>
                        {seen ? '✓' : ''}
                      </span>
                      {c.client}
                    </span>
                    <span className="hidden gap-1 sm:flex">
                      {c.tags.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </span>
                  </div>
                  <p className="mt-3 text-lg font-semibold leading-snug">{c.title}</p>
                  <p className="mt-auto pt-3 text-xs font-semibold uppercase tracking-wide text-muted group-hover:text-ink">{seen ? 'Открыть снова' : 'Открыть кейс'} →</p>
                </div>
              </button>
            </li>
          )
        })}
      </ul>
      <CaseDialog item={current} onClose={() => setCurrent(null)} />
    </Stage>
  )
}
