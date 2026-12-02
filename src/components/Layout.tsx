import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CONTACTS } from '../data/contacts'
import { Dot } from './ui'

const NAV = [
  { to: '/01', label: 'Путь 01–05' },
  { to: '/workflow', label: 'AI Workflow' },
  { to: '/stack', label: 'Стек' },
]

function Logo() {
  return (
    <Link to="/" className="flex flex-col items-center leading-none" aria-label="На главную">
      <span className="text-[19px] font-light tracking-[.42em]">DENIS</span>
      <span className="mt-1 text-[8px] font-semibold uppercase tracking-[.35em] text-muted">data × ai-first</span>
    </Link>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-paper/85 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
        <nav aria-label="Основная навигация" className="hidden gap-2 md:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                clsx('rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-wide transition', isActive ? 'bg-ink text-white' : 'bg-card hover:bg-white/60')
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="md:hidden" />
        <Logo />
        <div className="flex justify-end gap-2">
          <a href={CONTACTS.telegram.href} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-card px-4 py-2 text-[11px] font-semibold uppercase tracking-wide sm:inline-flex">
            <Dot /> Обсудить проект
          </a>
          <button
            type="button"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid size-9 place-items-center rounded-full bg-card text-lg md:hidden"
          >
            <span className={clsx('transition', open && 'rotate-45')}>+</span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Мобильное меню"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-3 mb-3 grid gap-2 rounded-[var(--radius-card)] bg-card p-3 md:hidden"
          >
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-wide hover:bg-paper">
                {n.label}
              </NavLink>
            ))}
            <a href={CONTACTS.telegram.href} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-wide">
              <Dot /> Обсудить проект
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Footer() {
  return (
    <footer className="mt-24 bg-night text-white">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-light tracking-[.42em]">DENIS</p>
          <p className="mt-3 max-w-sm text-sm text-soft">Денис Марфин — аналитик данных, который собирает продукты вместе с AI. Белград, удалённо или гибрид.</p>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.18em] text-soft">Связаться</p>
          <ul className="space-y-2 text-sm">
            {[CONTACTS.telegram, CONTACTS.email].map((c) => (
              <li key={c.label}>
                <a className="hover:text-mint" href={c.href} target="_blank" rel="noreferrer">
                  {c.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.18em] text-soft">Смотреть</p>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-mint" to="/workflow">AI Workflow</Link></li>
            <li><Link className="hover:text-mint" to="/stack">Стек</Link></li>
            {[CONTACTS.github, CONTACTS.repo].map((c) => (
              <li key={c.label}>
                <a className="hover:text-mint" href={c.href} target="_blank" rel="noreferrer">{c.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="overflow-hidden whitespace-nowrap pb-6 text-center text-[18vw] font-light leading-none tracking-[.08em] text-mint/90" aria-hidden>
        ZVENO
      </p>
    </footer>
  )
}

export function Layout() {
  const { pathname } = useLocation()
  // Важно: фигурные скобки. В новых Chrome scrollTo возвращает Promise,
  // а useEffect, вернувший не функцию, роняет React при навигации.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        К содержимому
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
