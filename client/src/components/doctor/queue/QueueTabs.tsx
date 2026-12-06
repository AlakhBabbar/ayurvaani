import { Tabs } from '@/components/ui/Tabs'
import { QUEUE_STATUSES } from '@/constants/app'
import type { QueueQueryResult } from '@/hooks/doctor/useQueueQuery'
import { useT } from '@/hooks/useT'
import type { VisitCounts } from '@/types'
import { QueueMineFilter } from './QueueMineFilter'

interface QueueTabsProps {
  query: QueueQueryResult
  /** Live counts per tab, or undefined while they load. */
  counts: VisitCounts | undefined
}

/**
 * One tab per queue status with its count, and on the end side the "mine" filter (not on the
 * waiting tab, where nobody is assigned yet). Below `sm` the filter sits on its own line.
 */
export function QueueTabs({ query, counts }: QueueTabsProps) {
  const { t } = useT('doctorQueue')
  const common = useT('common')
  const items = QUEUE_STATUSES.map((status) => ({
    to: query.hrefFor({ status, page: 1 }),
    label: common.t(`status.${status}`),
    count: counts?.[status],
    active: status === query.status,
  }))
  const showFilter = query.status !== 'waiting'

  return (
    <div className="flex flex-col sm:flex-row sm:items-end">
      <Tabs items={items} label={t('queue.tabsLabel')} className="sm:min-w-0 sm:flex-1" />
      {showFilter && (
        <QueueMineFilter query={query} className="justify-end pt-2 sm:border-b sm:border-line sm:ps-3 sm:pt-0" />
      )}
    </div>
  )
}
