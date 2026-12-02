import { motion } from 'motion/react'

interface ChainProps {
  total: number
  done: number
  /** Высота в px; ширина считается из числа звеньев. */
  size?: number
  className?: string
  label?: string
  /** dark — для тёмных плашек: звенья белые. */
  tone?: 'light' | 'dark'
}

const STEP = 46
const W = 66
const H = 34

/**
 * Цепь из звеньев — отсылка к 3D-цепи «Мы — звено» на mox-studio.ru.
 * Чётные звенья лежат плашмя, нечётные повёрнуты ребром — так цепь читается как сцепленная.
 */
export function Chain({ total, done, size = 40, className, label, tone = 'light' }: ChainProps) {
  const ink = tone === 'dark' ? '#ffffff' : 'var(--color-ink)'
  const empty = tone === 'dark' ? 'rgba(255,255,255,.18)' : 'var(--color-line)'
  const width = STEP * (total - 1) + W + 8
  const height = H + 8
  return (
    <svg
      role="img"
      aria-label={label ?? `Собрано звеньев: ${done} из ${total}`}
      viewBox={`0 0 ${width} ${height}`}
      height={size}
      width={(size / height) * width}
      className={className}
    >
      {Array.from({ length: total }, (_, i) => {
        const filled = i < done
        const flat = i % 2 === 0
        const h = flat ? H : 12
        const x = 4 + i * STEP
        const y = 4 + (H - h) / 2
        const isLast = filled && i === done - 1
        return (
          <g key={i}>
            <rect x={x} y={y} width={W} height={h} rx={h / 2} fill="none" stroke={empty} strokeWidth={7} />
            {filled && (
              <motion.rect
                x={x}
                y={y}
                width={W}
                height={h}
                rx={h / 2}
                fill="none"
                stroke={isLast ? 'var(--color-coral)' : ink}
                strokeWidth={7}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}
