
import type { ReactNode } from 'react'
import { CaretRightIcon } from '@phosphor-icons/react'
import { pressableClasses } from '@/components/ui/buttonStyles'
import { cx } from '@/components/ui/cx'

export interface ModeTileProps {
  /** A small drawing from components/illustrations, sized by this tile. */
  art: ReactNode
  title: string
  line: string
  onSelect: () => void
  disabled?: boolean
}

/** One large way-to-answer choice: a drawing, a title and one line. */
export function ModeTile({ art, title, line, onSelect, disabled }: ModeTileProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      className={cx(
        'flex min-h-36 w-full items-center gap-5 rounded-card border border-brand-line bg-brand-soft/40 p-5 text-start shadow-sm',
        'transition-colors duration-200 hover:border-brand hover:bg-brand-soft',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2',
        pressableClasses,
      )}
    >
      <span aria-hidden className="inline-flex w-24 shrink-0 md:w-32">
        {art}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="text-xl font-semibold leading-snug text-ink">{title}</span>
        <span className="text-base leading-relaxed text-ink-soft">{line}</span>
      </span>
      <CaretRightIcon size={24} aria-hidden className="shrink-0 text-brand-strong rtl:-scale-x-100" />
    </button>
  )
}
