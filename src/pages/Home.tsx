import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Chain } from '../components/Chain'
import { STAGES } from '../data/stages'
import { PillLink } from '../components/ui'
import { linksDone } from '../domain/journey'
import { useJourneyState } from '../store/journey'

const WORDS = ['DATA', 'AI', 'DESIGN', 'BUSINESS']

export function Home() {
  const [i, setI] = useState(0)
  const links = linksDone(useJourneyState())
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % WORDS.length), 1800)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
      <section className="flex min-h-[calc(100dvh-4rem)] flex-col justify-center py-10">
        <div className="h-[22vw] max-h-[220px] overflow-hidden sm:h-[16vw]" aria-hidden>
          <motion.p
            key={WORDS[i]}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
            className="display text-[20vw] sm:text-[14vw] xl:text-[200px]"
          >
            {WORDS[i]}
          </motion.p>
        </div>

        <h1 className="mt-6 max-w-4xl text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
          Я — <span className="text-muted">недостающее</span> звено между данными, AI и&nbsp;дизайном.
        </h1>
        <p className="mt-6 max-w-2xl text-base text-muted sm:text-lg">
          Денис Марфин — аналитик, который собирает продукты вместе с AI. Вместо резюме — проверка за 5 минут. По тому же процессу, по которому работает MOX: 01–05.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <PillLink to={links === 0 ? '/01' : STAGES[Math.min(links, 4)].to}>{links === 0 ? 'Начать проверку' : 'Продолжить'} →</PillLink>
          <PillLink to="/workflow" tone="light">
            Как это сделано
          </PillLink>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-5">
          <Chain total={5} done={links} size={34} />
          <p className="max-w-xs text-sm text-muted">Каждый этап добавляет звено. Замкнёте цепь — получите причины работать со мной, ранжированные под вас.</p>
        </div>
      </section>

      <section aria-label="Этапы" className="grid gap-3 pb-6 sm:grid-cols-2 lg:grid-cols-5">
        {[
          ['01', 'Погружаемся', 'Кто вы: тимлид, основатель или HR. От этого зависит итог.'],
          ['02', 'Исследуем', 'Кейсы как карточки: открывайте — портфель наполняется.'],
          ['03', 'Гипотезы', 'Четыре рабочих тикета. Угадайте, как я поступлю.'],
          ['04', 'Воплощаем', 'Распределите 100 очков между задачами для студии.'],
          ['05', 'Запускаем', 'Меморандум: рейтинг, причины, план на 90 дней.'],
        ].map(([n, t, d]) => (
          <div key={n} className="rounded-[var(--radius-card)] bg-card p-6">
            <p className="text-sm font-semibold text-coral">{n}</p>
            <p className="mt-6 text-lg font-semibold">{t}</p>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
