import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { Stage } from '../components/JourneyLayout'
import { METRIC_LABELS } from '../data/metrics'
import { TICKETS } from '../data/tickets'
import type { MetricKey, Ticket } from '../data/types'
import { matches } from '../domain/journey'
import { useJourney, useJourneyState } from '../store/journey'

function TicketCard({ t, index }: { t: Ticket; index: number }) {
  const picked = useJourney((s) => s.answers[t.id])
  const answer = useJourney((s) => s.answer)
  const same = picked === t.denisChoice

  return (
    <article className="rounded-[var(--radius-card)] bg-card p-5 sm:p-7">
      <header className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[.14em] text-muted">
        <span>Тикет #{String(index + 1).padStart(2, '0')} · от: {t.from}</span>
        {picked && <span className={clsx('rounded-full px-2.5 py-1 normal-case tracking-normal', same ? 'bg-mint text-ink' : 'bg-paper')}>{same ? 'Совпали' : 'Другой подход'}</span>}
      </header>
      <h2 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">{t.title}</h2>
      <p className="mt-2 text-sm text-muted">{t.body}</p>

      <fieldset className="mt-5 grid gap-2" disabled={!!picked}>
        <legend className="mb-2 text-sm font-medium">Как, по-вашему, поступит хороший специалист?</legend>
        {t.options.map((o) => {
          const isPicked = picked === o.id
          const isDenis = picked && o.id === t.denisChoice
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={isPicked}
              onClick={() => answer(t.id, o.id)}
              className={clsx(
                'flex items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition',
                !picked && 'border-line hover:border-ink',
                isPicked && 'border-ink bg-ink text-white',
                !isPicked && isDenis && 'border-coral',
                picked && !isPicked && !isDenis && 'border-line opacity-50',
              )}
            >
              <span className="mt-0.5 text-xs font-bold">{isDenis ? '★' : '○'}</span>
              <span className="flex-1">{o.label}</span>
              {isDenis && <span className="shrink-0 rounded-full bg-coral px-2 py-0.5 text-[10px] font-bold uppercase text-white">Денис</span>}
            </button>
          )
        })}
      </fieldset>

      <AnimatePresence>
        {picked && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
            <div className="mt-5 rounded-2xl bg-paper p-4 text-sm sm:p-5">
              <p className="font-semibold">Как поступаю я</p>
              <p className="mt-2 leading-relaxed">{t.story}</p>
              <p className="mt-3 text-xs text-muted">
                Доказательство: {t.proof} · В портфель:{' '}
                {Object.entries(t.delta)
                  .map(([k, v]) => `${METRIC_LABELS[k as MetricKey]} +${v}`)
                  .join(' · ')}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}

export function Stage03Tickets() {
  const s = useJourneyState()
  const { same, answered } = matches(s)
  const done = answered === TICKETS.length

  return (
    <Stage
      n="03"
      title="Четыре тикета из жизни"
      lead="Выберите, как поступили бы вы, — и сравните с тем, как поступаю я. Неправильных ответов нет: смотрим, совпадаем ли по подходу."
      next={{ to: '/04', label: 'К воплощению', ready: done, hint: `Разобрано ${answered} из ${TICKETS.length}` }}
    >
      <div className="grid gap-4">
        {TICKETS.map((t, i) => (
          <TicketCard key={t.id} t={t} index={i} />
        ))}
      </div>
      {done && (
        <p className="mt-6 rounded-[var(--radius-card)] bg-night p-6 text-white">
          Совпадение подходов: <b className="text-mint">{same} из {TICKETS.length}</b>.{' '}
          {same === TICKETS.length ? 'Похоже, мы уже работаем одинаково.' : same >= 2 ? 'Разные подходы — повод для хорошего разговора на интервью.' : 'Интересно! Обсудим, почему я делаю иначе?'}
        </p>
      )}
    </Stage>
  )
}
