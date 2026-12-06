import { useQueueRowText } from '@/hooks/doctor/useQueueRowText'
import type { QueueStatus, VisitListItem } from '@/types'
import { QueueTableFrame } from './QueueTableFrame'
import { QueueTableRow } from './QueueTableRow'

interface QueueTableProps {
  items: VisitListItem[]
  status: QueueStatus
  /** Moment the waiting times are measured to. */
  now: Date
  className?: string
}

/** The patients of one page as a table, shown from the `md` breakpoint up. */
export function QueueTable({ items, status, now, className }: QueueTableProps) {
  const rowText = useQueueRowText()
  return (
    <QueueTableFrame status={status} className={className}>
      {items.map((item) => (
        <QueueTableRow
          key={item.id}
          item={item}
          text={rowText(item, status, now)}
          showDoctor={status !== 'waiting'}
        />
      ))}
    </QueueTableFrame>
  )
}
