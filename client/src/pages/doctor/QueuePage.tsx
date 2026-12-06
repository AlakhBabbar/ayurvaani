import { QueueHeader } from '@/components/doctor/queue/QueueHeader'
import { QueueResults } from '@/components/doctor/queue/QueueResults'
import { QueueSkeleton } from '@/components/doctor/queue/QueueSkeleton'
import { QueueTabs } from '@/components/doctor/queue/QueueTabs'
import { Skeleton } from '@/components/ui/Skeleton'
import { QUEUE_PAGE_SIZE } from '@/constants/app'
import { useQueuePageClamp } from '@/hooks/doctor/useQueuePageClamp'
import { useQueueQuery } from '@/hooks/doctor/useQueueQuery'
import { useVisitCounts } from '@/hooks/queries/useVisitCounts'
import { useVisitList } from '@/hooks/queries/useVisitList'
import { useT } from '@/hooks/useT'

/** The doctor's patient queue: tabs by status, a page of patients, pagination. The view lives in the address. */
export default function QueuePage() {
  const { ready } = useT('common')
  const query = useQueueQuery()
  const { status, page, mine } = query
  const list = useVisitList({ status, page, pageSize: QUEUE_PAGE_SIZE, mine })
  const counts = useVisitCounts()
  useQueuePageClamp(list.data, list.isPlaceholderData, query)

  return (
    <div className="flex flex-col gap-6">
      <QueueHeader updatedAt={list.dataUpdatedAt} />
      {ready ? (
        <>
          <QueueTabs query={query} counts={counts.data} />
          <QueueResults
            query={query}
            data={list.data}
            error={list.error}
            isPlaceholderData={list.isPlaceholderData}
            dataUpdatedAt={list.dataUpdatedAt}
            onRetry={() => void list.refetch()}
          />
        </>
      ) : (
        <>
          <Skeleton className="h-12 w-full" />
          <QueueSkeleton status={status} />
        </>
      )}
    </div>
  )
}
