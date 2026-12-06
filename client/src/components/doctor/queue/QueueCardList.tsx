import { cx } from '@/components/ui/cx'
import { useQueueRowText } from '@/hooks/doctor/useQueueRowText'
import type { QueueStatus, VisitListItem } from '@/types'
import { QueueCard } from './QueueCard'

interface QueueCardListProps {
  items: VisitListItem[]
  status: QueueStatus
  /** Moment the waiting times are measured to. */
  now: Date
  className?: string
}

/** The patients of one page as stacked rows, shown below the `md` breakpoint. */
export function QueueCardList({ items, status, now, className }: QueueCardListProps) {
  const rowText = useQueueRowText()
  return (
    <ul className={cx('flex flex-col gap-2', className)}>
      {items.map((item) => (
        <li key={item.id}>
          <QueueCard item={item} text={rowText(item, status, now)} showDoctor={status !== 'waiting'} />
        </li>
      ))}
    </ul>
  )
}
