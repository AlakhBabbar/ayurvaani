import { Link } from 'react-router'
import { cx } from './cx'

export interface TabItem {
  to: string
  label: string
  /** Optional number shown after the label. */
  count?: number
  active: boolean
}

export interface TabsProps {
  items: TabItem[]
  /** Spoken name of the nav landmark. */
  label: string
  className?: string
}

/** A row of links styled as tabs. Scrolls sideways on narrow screens. The active one has `aria-current`. */
export function Tabs({ items, label, className }: TabsProps) {
  return (
    <nav aria-label={label} className={cx('border-b border-line', className)}>
      <ul className="-mb-px flex gap-1 overflow-x-auto [scrollbar-width:none]">
        {items.map((item) => (
          <li key={item.to} className="shrink-0">
            <Link
              to={item.to}
              aria-current={item.active ? 'page' : undefined}
              className={cx(
                'inline-flex min-h-12 items-center gap-2 border-b-2 px-3 text-base whitespace-nowrap',
                item.active
                  ? 'border-brand font-semibold text-ink'
                  : 'border-transparent font-medium text-ink-soft hover:border-line-strong hover:text-ink',
              )}
            >
              {item.label}
              {item.count !== undefined && (
                <span
                  className={cx(
                    'tabular rounded-full px-2 text-sm leading-normal',
                    item.active ? 'bg-brand-soft text-brand-strong' : 'bg-sunken text-ink-soft',
                  )}
                >
                  {item.count}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
