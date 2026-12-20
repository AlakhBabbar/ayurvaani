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
        'group flex min-h-32 w-full items-center gap-4 rounded-card border border-line bg-surface p-4 text-start',
        'hover:border-brand-line hover:shadow-md',
        pressableClasses,
      )}
    >
      <span aria-hidden className="inline-flex w-24 shrink-0 md:w-32">
        {art}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-xl font-semibold leading-snug text-ink">{title}</span>
        <span className="text-base leading-snug text-ink-soft">{line}</span>
      </span>
      <CaretRightIcon
        size={24}
        aria-hidden
        className="shrink-0 text-ink-faint transition-transform duration-200 ease-out group-hover:translate-x-1 rtl:-scale-x-100"
      />
    </button>
  )
}
