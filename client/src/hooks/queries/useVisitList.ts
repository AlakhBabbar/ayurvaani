import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { requireActor, useActor } from '@/hooks/useActor'
import { listVisits } from '@/services/api'
import type { VisitListQuery } from '@/types'
import { queryKeys } from './queryKeys'

/** How often the doctor's queue refreshes. Polling pauses while the tab is hidden. */
export const QUEUE_POLL_MS = 15_000

/** One page of the doctor's queue. Keeps the previous page on screen while the next loads. */
export function useVisitList(query: VisitListQuery) {
  const actor = useActor('doctor')
  return useQuery({
    queryKey: queryKeys.visits.list(query),
    queryFn: () => listVisits(query, requireActor(actor)),
    enabled: actor !== null,
    placeholderData: keepPreviousData,
    refetchInterval: QUEUE_POLL_MS,
  })
}
