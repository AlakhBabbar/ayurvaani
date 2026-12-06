import type { ReactNode } from 'react'
import { cx } from './cx'

export interface EmptyStateProps {
  title: string
  message?: string
  /** Picture above the title, e.g. an illustration or a 40px duotone icon. */
  art?: ReactNode
  /** One action, e.g. a Button or a Link styled with `buttonStyles`. */
  action?: ReactNode
  className?: string
}

/** Shown when a list or page has nothing in it: what happened, and what to do next. */
export function EmptyState({ title, message, art, action, className }: EmptyStateProps) {
  return (
    <div className={cx('flex flex-col items-center gap-3 px-5 py-12 text-center', className)}>
      {art && <div className="mb-2 text-ink-soft">{art}</div>}
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      {message && <p className="max-w-sm text-base text-ink-soft">{message}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  )
}
