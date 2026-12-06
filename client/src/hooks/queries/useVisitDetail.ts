import { useQuery } from '@tanstack/react-query'
import { requireActor, useActor } from '@/hooks/useActor'
import { getVisit } from '@/services/api'
import type { ActorRole } from '@/types'
import { queryKeys } from './queryKeys'

export interface VisitDetailOptions {
  /** Poll every this many milliseconds (e.g. while the summary is being written). */
  refetchInterval?: number | false
}

/** One visit with its answers and follow-ups, fetched as the patient or the doctor of this session. */
export function useVisitDetail(visitId: string, role: ActorRole, options: VisitDetailOptions = {}) {
  const actor = useActor(role)
  return useQuery({
    queryKey: queryKeys.visits.detail(visitId),
    queryFn: () => getVisit(visitId, requireActor(actor)),
    enabled: actor !== null && visitId !== '',
    refetchInterval: options.refetchInterval,
  })
}
