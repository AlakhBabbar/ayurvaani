import type { ComponentProps, ReactNode } from 'react'
import { cx } from './cx'

export type BadgeTone = 'neutral' | 'brand' | 'warn' | 'danger'

export interface BadgeProps extends ComponentProps<'span'> {
  /** Defaults to `neutral`. Use `warn` and `danger` only for urgency. */
  tone?: BadgeTone
  /** Small 16px icon before the text. */
  icon?: ReactNode
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'border-line bg-sunken text-ink-soft',
  brand: 'border-brand-line bg-brand-soft text-brand-strong',
  warn: 'border-warn-line bg-warn-soft text-warn',
  danger: 'border-danger-line bg-danger-soft text-danger',
}

/** Small rounded label for a status or count. */
export function Badge({ tone = 'neutral', icon, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-sm font-medium leading-snug',
        toneClasses[tone],
        className,
      )}
      {...rest}
    >
      {icon && (
        <span aria-hidden className="inline-flex shrink-0">
          {icon}
        </span>
      )}
      {children}
    </span>
  )
}
