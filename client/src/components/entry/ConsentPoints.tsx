import type { CSSProperties } from 'react'
import type { Icon } from '@phosphor-icons/react'
import { cx } from '@/components/ui/cx'

export interface ConsentPoint {
  icon: Icon
  text: string
  /** Mirror the icon in right-to-left languages (for icons that point a way). */
  directional?: boolean
}

export interface ConsentPointsProps {
  points: readonly ConsentPoint[]
  className?: string
}

/** The short promises on the consent screen, each with a duotone icon. */
export function ConsentPoints({ points, className }: ConsentPointsProps) {
  return (
    <ul className={cx('motion-stagger flex flex-col gap-3', className)}>
      {points.map(({ icon: PointIcon, text, directional }, index) => {
        const style: CSSProperties & { '--i': number } = { '--i': index }
        return (
          <li
            key={text}
            style={style}
            className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-sm"
          >
            <span
              aria-hidden
              className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-strong"
            >
              <PointIcon size={28} weight="duotone" className={directional ? 'rtl:-scale-x-100' : undefined} />
            </span>
            <p className="min-w-0 flex-1 text-lg leading-snug text-ink">{text}</p>
          </li>
        )
      })}
    </ul>
  )
}
