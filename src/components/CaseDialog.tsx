import { useEffect, useRef } from 'react'
import { METRIC_LABELS } from '../data/metrics'
import type { CaseStudy, MetricKey } from '../data/types'
import { CaseVisual } from './CaseVisual'
import { Tag } from './ui'

/** Карточка кейса на нативном <dialog>: фокус, Esc и затемнение — из коробки. */
export function CaseDialog({ item, onClose }: { item: CaseStudy | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (item && !d.open) d.showModal()
    if (!item && d.open) d.close()
  }, [item])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(860px,calc(100vw-1.5rem))] max-h-[calc(100dvh-1.5rem)] overflow-auto rounded-[var(--radius-card)] bg-card p-0 text-ink backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      {item && (
        <article>
          <CaseVisual item={item} large />
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[.18em] text-muted">{item.client}</span>
              {item.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{item.title}</h2>
            <p className="mt-4 text-muted">{item.task}</p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <section>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-[.18em] text-muted">Что сделал</h3>
                <ul className="space-y-2 text-sm">
                  {item.done.map((d) => (
                    <li key={d} className="flex gap-2"><span className="text-coral">—</span>{d}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-[.18em] text-muted">Результат</h3>
                <ul className="space-y-2 text-sm font-medium">
                  {item.result.map((d) => (
                    <li key={d} className="flex gap-2"><span className="text-mint">●</span>{d}</li>
                  ))}
                </ul>
              </section>
            </div>

            <p className="mt-6 rounded-2xl bg-paper p-4 text-sm"><b>Роль AI:</b> {item.aiRole}</p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-muted">
                В портфель:{' '}
                {Object.entries(item.delta)
                  .map(([k, v]) => `${METRIC_LABELS[k as MetricKey]} +${v}`)
                  .join(' · ')}
              </p>
              <div className="flex gap-2">
                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-[13px] font-semibold uppercase tracking-wide hover:border-ink">
                    GitHub ↗
                  </a>
                )}
                <button type="button" onClick={onClose} className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-[13px] font-semibold uppercase tracking-wide text-white">
                  Закрыть
                </button>
              </div>
            </div>
          </div>
        </article>
      )}
    </dialog>
  )
}
