import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { buttonStyles } from './buttonStyles'
import { cx } from './cx'

export interface PaginationProps {
  /** Current page, 1-based. */
  page: number
  totalPages: number
  hrefFor: (page: number) => string
  /** `status` is already formatted, e.g. "Page 2 of 5". It also names the nav landmark. */
  labels: { previous: string; next: string; status: string }
  className?: string
}

/** Previous and next links with the page status between them. Renders nothing for a single page. */
export function Pagination({ page, totalPages, hrefFor, labels, className }: PaginationProps) {
  if (totalPages <= 1) return null

  const previous = (
    <>
      <CaretLeftIcon size={20} aria-hidden className="rtl:-scale-x-100" />
      {labels.previous}
    </>
  )
  const next = (
    <>
      {labels.next}
      <CaretRightIcon size={20} aria-hidden className="rtl:-scale-x-100" />
    </>
  )

  return (
    <nav aria-label={labels.status} className={cx('flex items-center justify-between gap-3', className)}>
      <PageLink to={page > 1 ? hrefFor(page - 1) : null}>{previous}</PageLink>
      <p className="tabular text-sm text-ink-soft">{labels.status}</p>
      <PageLink to={page < totalPages ? hrefFor(page + 1) : null}>{next}</PageLink>
    </nav>
  )
}

/** A link, or an inert look-alike when there is nowhere to go. */
function PageLink({ to, children }: { to: string | null; children: ReactNode }) {
  const className = buttonStyles({ variant: 'secondary' })
  if (to === null) {
    return (
      <span aria-disabled="true" className={className}>
        {children}
      </span>
    )
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  )
}
