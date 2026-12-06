import type { QueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/hooks/queries/queryKeys'
import type { Visit, VisitDetail } from '@/types'

/** Applies `update` to the cached VisitDetail, if one is cached. */
export function updateCachedVisit(
  queryClient: QueryClient,
  visitId: string,
  update: (detail: VisitDetail) => VisitDetail,
): void {
  queryClient.setQueryData<VisitDetail>(queryKeys.visits.detail(visitId), (detail) => detail && update(detail))
}

/** Writes a fresh Visit record into the cached detail and refreshes the doctor's queue. */
export function storeVisit(queryClient: QueryClient, visit: Visit): void {
  updateCachedVisit(queryClient, visit.id, (detail) => ({ ...detail, visit }))
  void queryClient.invalidateQueries({ queryKey: queryKeys.visits.lists })
  void queryClient.invalidateQueries({ queryKey: queryKeys.visits.counts })
}
