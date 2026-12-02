import clsx from 'clsx'
import { Stage } from '../components/JourneyLayout'
import { ROLES } from '../data/roles'
import { useJourney } from '../store/journey'

export function Stage01Role() {
  const role = useJourney((s) => s.role)
  const setRole = useJourney((s) => s.setRole)

  return (
    <Stage
      n="01"
      title="Кто смотрит?"
      lead="Хорошая студия начинает с аудитории. Я тоже: от вашей роли зависит, какие аргументы окажутся в меморандуме первыми."
      next={{ to: '/02', label: 'К кейсам', ready: role !== null, hint: 'Выберите роль' }}
    >
      <div role="radiogroup" aria-label="Ваша роль" className="grid gap-3 md:grid-cols-3">
        {ROLES.map((r) => {
          const active = role === r.id
          return (
            <button
              key={r.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setRole(r.id)}
              className={clsx(
                'group flex min-h-56 flex-col justify-between rounded-[var(--radius-card)] p-6 text-left transition',
                active ? 'bg-ink text-white' : 'bg-card hover:-translate-y-1',
              )}
            >
              <span className={clsx('grid size-8 place-items-center rounded-full border text-sm', active ? 'border-mint bg-mint text-ink' : 'border-line')}>
                {active ? '✓' : ''}
              </span>
              <span>
                <span className="block text-xl font-semibold">{r.title}</span>
                <span className={clsx('mt-2 block text-sm', active ? 'text-white/70' : 'text-muted')}>{r.subtitle}</span>
                <span className={clsx('mt-4 block text-sm italic', active ? 'text-mint' : 'text-soft')}>«{r.question}»</span>
              </span>
            </button>
          )
        })}
      </div>
    </Stage>
  )
}
