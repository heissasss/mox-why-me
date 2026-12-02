import clsx from 'clsx'
import { motion } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { STAGES } from '../data/stages'
import { progress } from '../domain/journey'
import { useJourneyState } from '../store/journey'
import { Portfolio, PortfolioDock } from './Portfolio'
import { Eyebrow, PillLink } from './ui'


function StageNav() {
  const p = progress(useJourneyState())
  const ref = useRef<HTMLElement>(null)
  // На мобильном активный этап может оказаться за краем — прокручиваем к нему.
  useEffect(() => {
    ref.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [])
  return (
    <nav ref={ref} aria-label="Этапы" className="-mx-4 mb-8 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ol className="flex min-w-max gap-2">
        {STAGES.map((s) => {
          const done = s.key ? p[s.key] : false
          return (
            <li key={s.n}>
              <NavLink
                to={s.to}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition',
                    isActive ? 'bg-ink text-white' : 'bg-card text-ink hover:bg-white/60',
                  )
                }
              >
                <span className={clsx('tabular-nums', done && 'text-coral')}>{done ? '●' : s.n}</span>
                <span className="uppercase tracking-wide">{s.mox}</span>
              </NavLink>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

interface StageProps {
  n: string
  title: ReactNode
  lead: ReactNode
  children: ReactNode
  next?: { to: string; label: string; ready: boolean; hint: string }
}

export function Stage({ n, title, lead, children, next }: StageProps) {
  const mox = STAGES.find((s) => s.n === n)?.mox
  return (
    <div className="mx-auto max-w-[1320px] px-4 pb-28 pt-6 sm:px-6 lg:pb-10">
      <StageNav />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Eyebrow>
            {n} · {mox}
          </Eyebrow>
          <h1 className="display max-w-3xl text-4xl sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base text-muted sm:text-lg">{lead}</p>
          <div className="mt-10">{children}</div>
          {next && (
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <PillLink to={next.to} disabled={!next.ready}>
                {next.label} →
              </PillLink>
              {!next.ready && <span className="text-sm text-muted">{next.hint}</span>}
            </div>
          )}
        </motion.section>
        <div className="hidden lg:block">
          <div className="sticky top-20">
            <Portfolio />
          </div>
        </div>
      </div>
      <PortfolioDock />
    </div>
  )
}
