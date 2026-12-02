import { Eyebrow } from '../components/ui'
import { STACK } from '../data/stack'

export function Stack() {
  return (
    <div className="mx-auto max-w-[1320px] px-4 pt-6 sm:px-6">
      <Eyebrow>Стек</Eyebrow>
      <h1 className="display max-w-4xl text-5xl sm:text-7xl">Ничего лишнего</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        Статическое SPA: интерактив и логика на клиенте, без сервера и без секретов. Каждый инструмент выбран под масштаб проекта — и под то, чтобы AI-агенту было
        сложно ошибиться незаметно.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {STACK.map((g) => (
          <section key={g.group} className="rounded-[var(--radius-card)] bg-card p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[.18em] text-coral">{g.group}</h2>
            <dl className="mt-4 divide-y divide-line">
              {g.items.map((i) => (
                <div key={i.name} className="py-3">
                  <dt className="font-semibold">{i.name}</dt>
                  <dd className="mt-1 text-sm text-muted">{i.why}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <section className="mt-4 rounded-[var(--radius-card)] bg-night p-6 text-white sm:p-8">
        <h2 className="text-xs font-semibold uppercase tracking-[.18em] text-mint">Структура кода</h2>
        <pre className="mt-4 overflow-x-auto text-[13px] leading-relaxed text-soft">{`src/
├── data/        контент: кейсы, тикеты, инициативы, причины, workflow
├── domain/      чистая логика: метрики, рейтинг, план, ссылка + тесты
├── store/       Zustand: состояние пути, сохраняется в localStorage
├── components/  Layout, Chain, Portfolio, CaseDialog, UI-примитивы
└── pages/       Home, 01–05, Workflow, Stack`}</pre>
      </section>
    </div>
  )
}
