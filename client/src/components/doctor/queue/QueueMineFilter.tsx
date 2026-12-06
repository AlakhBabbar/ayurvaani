import { Link } from 'react-router'
import { cx } from '@/components/ui/cx'
import { pressableClasses } from '@/components/ui/buttonStyles'
import type { QueueQueryResult } from '@/hooks/doctor/useQueueQuery'
import { useT } from '@/hooks/useT'

interface QueueMineFilterProps {
  query: QueueQueryResult
  className?: string
}

/** Two quiet links, "All patients" and "My patients". The current one is marked with `aria-current`. */
export function QueueMineFilter({ query, className }: QueueMineFilterProps) {
  const { t } = useT('doctorQueue')
  const options = [
    { mine: false, label: t('queue.filter.all') },
    { mine: true, label: t('queue.filter.mine') },
  ]

  return (
    <nav aria-label={t('queue.filterLabel')} className={cx('flex items-center gap-1', className)}>
      {options.map((option) => {
        const active = option.mine === query.mine
        return (
          <Link
            key={option.label}
            to={query.hrefFor({ mine: option.mine, page: 1 })}
            aria-current={active ? 'page' : undefined}
            className={cx(
              'inline-flex min-h-12 items-center rounded-control px-3 text-sm whitespace-nowrap',
              pressableClasses,
              active ? 'font-semibold text-brand-strong' : 'font-medium text-ink-soft hover:bg-sunken hover:text-ink',
            )}
          >
            {option.label}
          </Link>
        )
      })}
    </nav>
  )
}
