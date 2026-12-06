import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { requireActor, useActor } from '@/hooks/useActor'
import { getVisitCounts } from '@/services/api'
import { queryKeys } from './queryKeys'
import { QUEUE_POLL_MS } from './useVisitList'

/** How many visits sit in each queue tab, for the doctor. */
export function useVisitCounts() {
  const actor = useActor('doctor')
  return useQuery({
    queryKey: queryKeys.visits.counts,
    queryFn: () => getVisitCounts(requireActor(actor)),
    enabled: actor !== null,
    placeholderData: keepPreviousData,
    refetchInterval: QUEUE_POLL_MS,
  })
}
