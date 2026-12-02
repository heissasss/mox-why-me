import clsx from 'clsx'
import type { ComponentProps, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type Tone = 'dark' | 'light' | 'ghost'

const pill = (tone: Tone, disabled?: boolean) =>
  clsx(
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[13px] font-semibold uppercase tracking-wide transition',
    tone === 'dark' && 'bg-ink text-white hover:bg-black/80',
    tone === 'light' && 'bg-card text-ink shadow-[0_1px_0_rgba(0,0,0,.06)] hover:bg-white/70',
    tone === 'ghost' && 'border border-line text-ink hover:border-ink',
    disabled && 'pointer-events-none opacity-35',
  )

/** Кнопка-«пилюля» как на mox-studio.ru. */
export function PillButton({ tone = 'dark', className, ...rest }: ComponentProps<'button'> & { tone?: Tone }) {
  return <button type="button" className={clsx(pill(tone, rest.disabled), className)} {...rest} />
}

export function PillLink({ tone = 'dark', className, disabled, ...rest }: LinkProps & { tone?: Tone; disabled?: boolean }) {
  return <Link aria-disabled={disabled} tabIndex={disabled ? -1 : undefined} className={clsx(pill(tone, disabled), className)} {...rest} />
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-line px-2.5 py-1 text-[11px] font-medium lowercase text-muted">{children}</span>
}

export function Dot({ className }: { className?: string }) {
  return <span aria-hidden className={clsx('inline-block size-2 rounded-full bg-mint', className)} />
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-xs font-semibold uppercase tracking-[.18em] text-muted">{children}</p>
}
