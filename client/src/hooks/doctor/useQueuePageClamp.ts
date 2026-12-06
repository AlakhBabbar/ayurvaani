import { useEffect } from 'react'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import type { Paginated, VisitListItem } from '@/types'
import type { QueueQueryResult } from './useQueueQuery'

/**
 * When the address asks for a page past the last one (the list came back empty although the
 * queue is not), replaces the address with the last page.
 */
export function useQueuePageClamp(
  data: Paginated<VisitListItem> | undefined,
  isPlaceholderData: boolean,
  query: QueueQueryResult,
): void {
  const navigate = useAppNavigate()
  const lastPage = data && !isPlaceholderData && data.items.length === 0 && data.total > 0 ? data.totalPages : null
  const { page, hrefFor } = query

  useEffect(() => {
    if (lastPage !== null && lastPage >= 1 && page > lastPage) {
      navigate(hrefFor({ page: lastPage }), { replace: true })
    }
  }, [lastPage, page, hrefFor, navigate])
}
