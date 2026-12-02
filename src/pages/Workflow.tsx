import type { ReactNode } from 'react'
import { Eyebrow, Tag } from '../components/ui'
import { CONTACTS } from '../data/contacts'
import { AI_MISTAKES, CHECKS, CONTEXT_RULES, DELEGATION, PROMPTS, TIMELINE, TOKENS_NOTE, TOOLS } from '../data/workflow'

function Block({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-10 lg:grid-cols-[260px_1fr]">
      <div>
        <p className="text-sm font-semibold text-coral">{n}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h2>
      </div>
      <div>{children}</div>
    </section>
  )
}

export function Workflow() {
  const total = TIMELINE.reduce((a, t) => a + t.minutes, 0)
  return (
    <div className="mx-auto max-w-[1320px] px-4 pt-6 sm:px-6">
      <Eyebrow>AI Workflow</Eyebrow>
      <h1 className="display max-w-4xl text-5xl sm:text-7xl">Как это сделано</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        Сайт собран AI-агентом по моим решениям — от брифа до деплоя. Ниже реальный процесс: инструменты, промпты, ошибки AI и как я их ловил. Полная версия —{' '}
        <a className="underline decoration-coral underline-offset-4" href={`${CONTACTS.repo.href}/blob/main/AI_WORKLOG.md`} target="_blank" rel="noreferrer">
          AI_WORKLOG.md
        </a>
        .
      </p>

      <Block n="01" title="Инструменты и модели">
        <ul className="grid gap-3 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <li key={t.name} className="rounded-[var(--radius-card)] bg-card p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold">{t.name}</p>
                <Tag>{t.kind}</Tag>
              </div>
              <p className="mt-2 text-sm text-muted">{t.use}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block n="02" title="Кто что делал">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-night p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-mint">AI</p>
            <ul className="mt-4 space-y-2 text-sm">{DELEGATION.ai.map((d) => <li key={d}>— {d}</li>)}</ul>
          </div>
          <div className="rounded-[var(--radius-card)] bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-coral">Я</p>
            <ul className="mt-4 space-y-2 text-sm">{DELEGATION.me.map((d) => <li key={d}>— {d}</li>)}</ul>
          </div>
        </div>
      </Block>

      <Block n="03" title="Как формировал контекст">
        <ol className="space-y-3">
          {CONTEXT_RULES.map((r, i) => (
            <li key={r} className="flex gap-4 rounded-2xl bg-card p-4 text-sm">
              <span className="font-semibold text-coral">{i + 1}</span>
              {r}
            </li>
          ))}
        </ol>
      </Block>

      <Block n="04" title="Ключевые промпты">
        <div className="space-y-3">
          {PROMPTS.map((p) => (
            <figure key={p.title} className="rounded-[var(--radius-card)] bg-card p-5 sm:p-6">
              <figcaption className="text-xs font-semibold uppercase tracking-[.14em] text-muted">{p.title}</figcaption>
              <blockquote className="mt-3 border-l-2 border-coral pl-4 font-mono text-[13px] leading-relaxed">{p.text}</blockquote>
              <p className="mt-3 text-sm text-muted">{p.why}</p>
            </figure>
          ))}
        </div>
      </Block>

      <Block n="05" title="Где AI ошибался">
        <div className="space-y-3">
          {AI_MISTAKES.map((m, i) => (
            <div key={i} className="grid gap-3 rounded-[var(--radius-card)] bg-card p-5 sm:grid-cols-2 sm:p-6">
              <p className="text-sm">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-[.14em] text-coral">Ошибка №{i + 1}</span>
                {m.what}
              </p>
              <p className="text-sm">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-[.14em] text-muted">Как исправили</span>
                {m.fix}
              </p>
            </div>
          ))}
        </div>
      </Block>

      <Block n="06" title="Как проверял">
        <ul className="grid gap-3 sm:grid-cols-2">
          {CHECKS.map((c) => (
            <li key={c.name} className="rounded-2xl bg-card p-5 text-sm">
              <p className="font-semibold">{c.name}</p>
              <p className="mt-1 text-muted">{c.detail}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block n="07" title="Время и токены">
        <div className="rounded-[var(--radius-card)] bg-card p-5 sm:p-6">
          <ul className="space-y-3">
            {TIMELINE.map((t) => (
              <li key={t.stage} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 text-sm sm:grid-cols-[220px_1fr_auto]">
                <span className="font-medium">{t.stage}</span>
                <span className="order-3 col-span-2 h-2 overflow-hidden rounded-full bg-paper sm:order-none sm:col-span-1">
                  <span className="block h-full rounded-full bg-ink" style={{ width: `${(t.minutes / total) * 100}%` }} />
                </span>
                <span className="text-right tabular-nums text-muted">{t.minutes} мин</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-line pt-4 text-sm">
            Итого: <b>~{Math.round((total / 60) * 10) / 10} ч</b> от брифа до релиза.
          </p>
          <p className="mt-2 text-sm text-muted">{TOKENS_NOTE}</p>
        </div>
      </Block>
    </div>
  )
}
