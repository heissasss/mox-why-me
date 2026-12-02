import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from 'recharts'
import { METRIC_LABELS } from '../data/metrics'
import { METRIC_KEYS } from '../data/types'
import { computeMetrics, linksDone, score, verdict } from '../domain/journey'
import { useJourneyState } from '../store/journey'
import { Chain } from './Chain'

function useSnapshot() {
  const s = useJourneyState()
  const metrics = computeMetrics(s)
  return { s, metrics, total: score(metrics, s.role), v: verdict(s), links: linksDone(s) }
}

function RadarBlock({ height }: { height: number }) {
  const { metrics } = useSnapshot()
  const data = METRIC_KEYS.map((k) => ({ axis: METRIC_LABELS[k], value: metrics[k] }))
  return (
    <div style={{ height }} aria-hidden>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="68%">
          <PolarGrid stroke="#dcdcdc" />
          <PolarAngleAxis dataKey="axis" tick={{ fill: '#717171', fontSize: 10, fontWeight: 600 }} />
          <Radar dataKey="value" stroke="#111" strokeWidth={2} fill="#ff8562" fillOpacity={0.35} isAnimationActive animationDuration={500} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}

function MetricList() {
  const { metrics } = useSnapshot()
  return (
    <ul className="space-y-2">
      {METRIC_KEYS.map((k) => (
        <li key={k}>
          <div className="flex justify-between text-xs">
            <span className="text-muted">{METRIC_LABELS[k]}</span>
            <span className="font-semibold">{metrics[k]}</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-paper">
            <motion.div className="h-full rounded-full bg-ink" animate={{ width: `${metrics[k]}%` }} transition={{ duration: 0.5 }} />
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Живой «портфель» due diligence: обновляется от каждого действия посетителя. */
export function Portfolio() {
  const { total, v, links, s } = useSnapshot()
  return (
    <aside aria-label="Портфель доказательств" className="rounded-[var(--radius-card)] bg-card p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-muted">Портфель</p>
          <p className="mt-1 text-5xl font-semibold tracking-tight" aria-live="polite">
            {total}
            <span className="text-lg text-soft">/100</span>
          </p>
        </div>
        <span className={clsx('rounded-full px-3 py-1 text-[11px] font-bold', v.code === 'HOLD' ? 'bg-paper text-muted' : 'bg-mint text-ink')}>{v.code}</span>
      </div>
      <RadarBlock height={210} />
      <MetricList />
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <Chain total={5} done={links} size={22} />
        <span className="text-xs text-muted">кейсов: {s.opened.length}</span>
      </div>
    </aside>
  )
}

/** Мобильная версия: компактная плашка снизу, по тапу — полный портфель. */
export function PortfolioDock() {
  const [open, setOpen] = useState(false)
  const { total, v, links } = useSnapshot()
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mb-2 max-h-[70vh] overflow-auto rounded-[var(--radius-card)] bg-card p-5 shadow-2xl"
          >
            <RadarBlock height={190} />
            <MetricList />
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 rounded-full bg-ink px-5 py-3 text-white shadow-xl"
      >
        <span className="text-sm font-semibold">
          Портфель <span className="text-mint">{total}</span>/100
        </span>
        <span>
          <Chain total={5} done={links} size={16} tone="dark" />
        </span>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">{v.code}</span>
      </button>
    </div>
  )
}
