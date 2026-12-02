import clsx from 'clsx'
import { motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Chain } from '../components/Chain'
import { Stage } from '../components/JourneyLayout'
import { PillButton, PillLink } from '../components/ui'
import { CONTACTS } from '../data/contacts'
import { METRIC_LABELS } from '../data/metrics'
import { ROLES } from '../data/roles'
import { TICKETS } from '../data/tickets'
import {
  buildPlan,
  computeMetrics,
  decodeJourney,
  encodeJourney,
  linksDone,
  matches,
  rankReasons,
  score,
  verdict,
  type JourneyState,
} from '../domain/journey'
import { useJourney, useJourneyState } from '../store/journey'

function shareUrl(s: JourneyState) {
  const base = `${window.location.origin}${window.location.pathname}`
  return `${base}#/05?s=${encodeJourney(s)}`
}

function Memo({ s, shared }: { s: JourneyState; shared: boolean }) {
  const reset = useJourney((st) => st.reset)
  const [copied, setCopied] = useState<'idle' | 'ok' | 'manual'>('idle')
  const metrics = computeMetrics(s)
  const total = score(metrics, s.role)
  const v = verdict(s)
  const reasons = rankReasons(metrics, s.role)
  const role = ROLES.find((r) => r.id === s.role)
  const m = matches(s)
  const plan = buildPlan(s.alloc)
  const complete = v.code !== 'HOLD'
  const url = shareUrl(s)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied('ok')
    } catch {
      setCopied('manual')
    }
  }

  return (
    <>
      {shared && (
        <p className="mb-6 rounded-2xl bg-mint/40 p-4 text-sm">
          Это меморандум, который собрал другой человек. <PillLink to="/01" tone="light" className="ml-2 !min-h-9">Пройти самому</PillLink>
        </p>
      )}

      <div className="rounded-[var(--radius-card)] bg-night p-6 text-white sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-soft">Рейтинг</p>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={clsx('display mt-2 text-5xl sm:text-7xl', complete ? 'text-mint' : 'text-soft')}>
          {v.code}
        </motion.p>
        <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <p className="text-5xl font-medium tabular-nums">
            {total}
            <span className="text-xl text-soft">/100</span>
          </p>
          <p className="max-w-md text-sm text-soft">
            {v.note}
            {role && <span className="mt-1 block text-xs uppercase tracking-[.14em]">взгляд: {role.title}</span>}
          </p>
        </div>
        <div className="mt-8 overflow-x-auto">
          <Chain total={5} done={complete ? 5 : linksDone(s)} size={44} tone="dark" label={complete ? 'Цепь замкнулась' : undefined} />
        </div>
      </div>

      <section aria-label="Причины" className="mt-8">
        <h2 className="text-2xl font-semibold tracking-tight">Пять звеньев — пять причин</h2>
        <p className="mt-1 text-sm text-muted">Порядок — по вашему пути: доказательства, которые вы открыли, × важность для вашей роли.</p>
        <ol className="mt-5 grid gap-3">
          {reasons.map((r, i) => (
            <motion.li
              key={r.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className={clsx('grid gap-3 rounded-[var(--radius-card)] p-5 sm:grid-cols-[64px_1fr_auto] sm:items-center sm:p-6', i < 3 ? 'bg-card' : 'bg-card/50')}
            >
              <span className={clsx('text-3xl font-medium', i < 3 ? 'text-coral' : 'text-soft')}>{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="block text-lg font-semibold">{r.title}</span>
                <span className="mt-1 block text-sm text-muted">{r.text}</span>
              </span>
              <span className="text-sm font-semibold tabular-nums text-muted">
                {METRIC_LABELS[r.metric]} · {metrics[r.metric]}
              </span>
            </motion.li>
          ))}
        </ol>
      </section>

      <section className="mt-8 grid gap-3 md:grid-cols-2">
        <div className="rounded-[var(--radius-card)] bg-card p-6">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-muted">Совпадение подходов</p>
          <p className="mt-3 text-4xl font-medium">
            {m.same}<span className="text-soft">/{TICKETS.length}</span>
          </p>
          <p className="mt-2 text-sm text-muted">тикетов, где ваш ответ совпал с моим</p>
        </div>
        <div className="rounded-[var(--radius-card)] bg-card p-6">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-muted">Фокус на первые 90 дней</p>
          {plan[0].items.length ? (
            <ul className="mt-3 space-y-1 text-sm">
              {plan[0].items.map(({ initiative }) => (
                <li key={initiative.id}>
                  <b>{initiative.title}</b> — {s.alloc[initiative.id]} очков
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted">План ещё не собран — этап 04.</p>
          )}
        </div>
      </section>

      <section className="mt-8 rounded-[var(--radius-card)] bg-ink p-6 text-white sm:p-10">
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">06 · Дружим и поддерживаем</h2>
        <p className="mt-3 max-w-xl text-soft">Если цепь сошлась — давайте обсудим, с какого звена начать.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={CONTACTS.telegram.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-mint px-5 text-[13px] font-semibold uppercase tracking-wide text-ink">
            Написать в Telegram
          </a>
          <a href={CONTACTS.email.href} className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-5 text-[13px] font-semibold uppercase tracking-wide">
            {CONTACTS.email.value}
          </a>
          {!shared && (
            <button type="button" onClick={copy} className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-5 text-[13px] font-semibold uppercase tracking-wide">
              {copied === 'ok' ? 'Ссылка скопирована ✓' : 'Поделиться меморандумом'}
            </button>
          )}
        </div>
        {copied === 'manual' && <input readOnly value={url} onFocus={(e) => e.currentTarget.select()} aria-label="Ссылка на меморандум" className="mt-4 w-full rounded-xl bg-white/10 p-3 text-xs" />}
      </section>

      {!shared && (
        <div className="mt-6 flex justify-end">
          <PillButton tone="ghost" onClick={reset}>
            Начать заново
          </PillButton>
        </div>
      )}
    </>
  )
}

export function Stage05Memo() {
  const own = useJourneyState()
  const [params] = useSearchParams()
  const code = params.get('s')
  const shared = useMemo(() => (code ? decodeJourney(code) : null), [code])

  return (
    <Stage n="05" title="Меморандум" lead="Итог due diligence: рейтинг, причины в порядке важности для вас и план на первые 90 дней.">
      {code && !shared && <p className="mb-6 rounded-2xl bg-coral/20 p-4 text-sm">Ссылка повреждена — показываю ваш собственный меморандум.</p>}
      <Memo s={shared ?? own} shared={!!shared} />
    </Stage>
  )
}
