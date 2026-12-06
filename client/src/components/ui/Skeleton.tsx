import type { ComponentProps } from 'react'
import { cx } from './cx'

/**
 * Placeholder block in the shape of content that is loading. Size it with classes,
 * e.g. `<Skeleton className="h-16 w-full" />`. Hidden from assistive tech.
 */
export function Skeleton({ className, ...rest }: ComponentProps<'div'>) {
  return <div aria-hidden className={cx('motion-pulse rounded-control bg-sunken', className)} {...rest} />
}
