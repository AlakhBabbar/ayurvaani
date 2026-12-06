import type { ReactNode } from 'react'
import { cx } from './cx'

export interface ScreenProps {
  /** Usually a PageHeader. */
  header?: ReactNode
  children: ReactNode
  /** Usually a BottomBar. */
  footer?: ReactNode
  /** Classes for the content region. */
  className?: string
}

/**
 * Scaffold of every patient screen: header, scrolling content, bottom bar. The content region
 * carries the `page` view-transition name, so it slides between screens while the header and
 * bottom bar stay put.
 */
export function Screen({ header, children, footer, className }: ScreenProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      {header}
      <main className={cx('vt-page flex flex-1 flex-col px-5 pt-4 pb-8', className)}>{children}</main>
      {footer}
    </div>
  )
}
