import { useMutation, useQueryClient } from '@tanstack/react-query'
import { requireActor, useActor } from '@/hooks/useActor'
import { requestFollowUps } from '@/services/api'
import { updateCachedVisit } from './visitCache'

/** Asks for AI follow-up questions and stores them in the cached VisitDetail. Call `mutate()`. */
export function useFollowUps(visitId: string) {
  const actor = useActor('patient')
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => requestFollowUps(visitId, requireActor(actor)),
    onSuccess: ({ questions }) =>
      updateCachedVisit(queryClient, visitId, (detail) => ({ ...detail, followUps: questions })),
  })
}
