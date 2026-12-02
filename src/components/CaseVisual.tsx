import clsx from 'clsx'
import type { CaseStudy } from '../data/types'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

/** Скриншот из репозитория или, если его нет, крупная цифра «было → стало». */
export function CaseVisual({ item, large }: { item: CaseStudy; large?: boolean }) {
  if (item.image) {
    return (
      <div className={clsx('overflow-hidden bg-paper', large ? 'aspect-[16/8]' : 'aspect-[16/10] rounded-[20px]')}>
        <img src={asset(item.image)} alt={`Скриншот: ${item.title}`} loading="lazy" className="size-full object-cover object-top" />
      </div>
    )
  }
  const s = item.stat!
  return (
    <div className={clsx('flex flex-col justify-center bg-night p-6 text-white', large ? 'aspect-[16/7]' : 'aspect-[16/10] rounded-[20px]')}>
      <p className={clsx('font-medium tracking-tight', large ? 'text-5xl sm:text-7xl' : 'text-3xl sm:text-4xl')}>
        <span className="text-soft line-through decoration-coral decoration-2">{s.from}</span> <span className="text-mint">→ {s.to}</span>
      </p>
      <p className="mt-3 text-sm text-soft">{s.caption}</p>
    </div>
  )
}
