import { useMutation, useQueryClient } from '@tanstack/react-query'
import { requireActor, useActor } from '@/hooks/useActor'
import { submitVisit } from '@/services/api'
import { storeVisit } from './visitCache'

/** Sends the finished intake to the queue. The returned Visit carries the token. Call `mutate()`. */
export function useSubmitVisit(visitId: string) {
  const actor = useActor('patient')
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => submitVisit(visitId, requireActor(actor)),
    onSuccess: (visit) => storeVisit(queryClient, visit),
  })
}
