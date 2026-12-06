import { useMutation, useQueryClient } from '@tanstack/react-query'
import { requireActor, useActor } from '@/hooks/useActor'
import { updateVisit } from '@/services/api'
import type { UpdateVisitBody } from '@/types'
import { storeVisit } from './visitCache'

/** Changes a visit's status or notes as the session's doctor, then refreshes the queue. */
export function useUpdateVisit(visitId: string) {
  const actor = useActor('doctor')
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: UpdateVisitBody) => updateVisit(visitId, body, requireActor(actor)),
    onSuccess: (visit) => storeVisit(queryClient, visit),
  })
}
