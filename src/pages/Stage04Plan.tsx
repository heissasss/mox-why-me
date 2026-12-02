import clsx from 'clsx'
import { Stage } from '../components/JourneyLayout'
import { PillButton } from '../components/ui'
import { INITIATIVES } from '../data/initiatives'
import { ALLOC_STEP, ALLOC_TOTAL, allocTotal, buildPlan } from '../domain/journey'
import { useJourney } from '../store/journey'

export function Stage04Plan() {
  const alloc = useJourney((s) => s.alloc)
  const allocate = useJourney((s) => s.allocate)
  const total = allocTotal(alloc)
  const left = ALLOC_TOTAL - total
  const plan = buildPlan(alloc)

  return (
    <Stage
      n="04"
      title="Что я сделаю в студии"
      lead="У вас 100 очков. Распределите их между задачами, где данные и AI усилят процесс MOX. План на 30/60/90 дней соберётся под ваш выбор."
      next={{ to: '/05', label: 'К меморандуму', ready: left === 0, hint: `Осталось распределить: ${left}` }}
    >
      <div className="mb-4 flex items-center gap-4">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-card">
          <div className="h-full rounded-full bg-coral transition-all" style={{ width: `${total}%` }} />
        </div>
        <span className="w-20 text-right text-sm font-semibold tabular-nums" aria-live="polite">
          {total}/{ALLOC_TOTAL}
        </span>
      </div>

      <ul className="grid gap-3">
        {INITIATIVES.map((i) => {
          const v = alloc[i.id] ?? 0
          const max = v + left
          return (
            <li key={i.id} className={clsx('rounded-[var(--radius-card)] bg-card p-5 transition sm:p-6', v > 0 && 'ring-2 ring-ink')}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-[.14em] text-coral">усиливает: {i.moxStep}</p>
                  <h2 className="mt-2 text-lg font-semibold">{i.title}</h2>
                  <p className="mt-1 text-sm text-muted">{i.pitch}</p>
                </div>
                <div className="flex items-center gap-2">
                  <PillButton tone="ghost" className="!min-h-10 !px-4" aria-label={`Убрать 10 очков: ${i.title}`} disabled={v === 0} onClick={() => allocate(i.id, v - ALLOC_STEP)}>
                    −
                  </PillButton>
                  <span className="w-10 text-center text-xl font-semibold tabular-nums">{v}</span>
                  <PillButton className="!min-h-10 !px-4" aria-label={`Добавить 10 очков: ${i.title}`} disabled={left === 0} onClick={() => allocate(i.id, v + ALLOC_STEP)}>
                    +
                  </PillButton>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={ALLOC_TOTAL}
                step={ALLOC_STEP}
                value={v}
                aria-label={`Очки: ${i.title}`}
                onChange={(e) => allocate(i.id, Math.min(Number(e.target.value), max))}
                className="mt-4 w-full"
              />
            </li>
          )
        })}
      </ul>

      <section aria-label="План 30/60/90" className="mt-10">
        <h2 className="text-2xl font-semibold tracking-tight">План на 90 дней</h2>
        {plan[0].items.length === 0 ? (
          <p className="mt-3 text-muted">Дайте инициативе 20+ очков — она появится в плане.</p>
        ) : (
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {plan.map((col) => (
              <div key={col.day} className="rounded-[var(--radius-card)] bg-night p-5 text-white">
                <p className="text-4xl font-medium text-mint">{col.day}</p>
                <p className="text-xs uppercase tracking-[.18em] text-soft">дней</p>
                <ul className="mt-4 space-y-3 text-sm">
                  {col.items.map(({ initiative, text }) => (
                    <li key={initiative.id}>
                      <span className="block text-[11px] font-semibold uppercase tracking-wide text-coral">{initiative.title}</span>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </Stage>
  )
}
