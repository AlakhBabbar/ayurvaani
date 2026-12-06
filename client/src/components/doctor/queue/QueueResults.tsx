import { ErrorState } from '@/components/ui/ErrorState'
import { Pagination } from '@/components/ui/Pagination'
import { cx } from '@/components/ui/cx'
import type { QueueQueryResult } from '@/hooks/doctor/useQueueQuery'
import { useT } from '@/hooks/useT'
import { isNetworkError } from '@/services/api'
import type { Paginated, VisitListItem } from '@/types'
import { QueueCardList } from './QueueCardList'
import { QueueEmpty } from './QueueEmpty'
import { QueueSkeleton } from './QueueSkeleton'
import { QueueTable } from './QueueTable'

interface QueueResultsProps {
  query: QueueQueryResult
  data: Paginated<VisitListItem> | undefined
  error: Error | null
  /** True while another page or tab loads and the previous one is still on screen. */
  isPlaceholderData: boolean
  /** When `data` arrived (ms). Waiting times are measured to it. */
  dataUpdatedAt: number
  onRetry: () => void
}

/** The list area of the queue: skeleton, error, empty, or the patients with pagination. */
export function QueueResults({ query, data, error, isPlaceholderData, dataUpdatedAt, onRetry }: QueueResultsProps) {
  const { t } = useT('doctorQueue')
  const common = useT('common')

  if (!data) {
    if (error) {
      return (
        <ErrorState
          title={isNetworkError(error) ? common.t('error.offline') : common.t('error.generic')}
          actionLabel={common.t('action.retry')}
          onAction={onRetry}
        />
      )
    }
    return <QueueSkeleton status={query.status} />
  }

  if (data.items.length === 0) {
    // Past the last page the address is about to be replaced (useQueuePageClamp); keep the skeleton meanwhile.
    const pending = isPlaceholderData || (data.total > 0 && query.page > data.totalPages)
    return pending ? <QueueSkeleton status={query.status} /> : <QueueEmpty query={query} />
  }

  const { status } = query
  const now = new Date(dataUpdatedAt)

  return (
    <div
      aria-busy={isPlaceholderData || undefined}
      className={cx('flex flex-col gap-6 transition-opacity duration-200', isPlaceholderData && 'opacity-60')}
    >
      <QueueTable items={data.items} status={status} now={now} className="hidden md:block" />
      <QueueCardList items={data.items} status={status} now={now} className="md:hidden" />
      <Pagination
        page={data.page}
        totalPages={data.totalPages}
        hrefFor={(page) => query.hrefFor({ page })}
        labels={{
          previous: t('pagination.previous'),
          next: t('pagination.next'),
          status: t('pagination.status', { page: data.page, total: data.totalPages }),
        }}
      />
    </div>
  )
}
