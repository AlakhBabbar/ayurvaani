import { useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/hooks/queries/queryKeys'
import { requireActor, useActor } from '@/hooks/useActor'
import { useLanguage } from '@/hooks/useLanguage'
import { createVisit } from '@/services/api'
import type { VisitDetail } from '@/types'

/** Starts a visit for the session's patient in the current language. Call `mutate()` once consent is given. */
export function useCreateVisit() {
  const actor = useActor('patient')
  const { language } = useLanguage()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => {
      const patient = requireActor(actor)
      return createVisit({ patientId: patient.id, language, consentAccepted: true }, patient)
    },
    onSuccess: (visit) => {
      const detail: VisitDetail = { visit, answers: [], followUps: [], chat: null }
      queryClient.setQueryData(queryKeys.visits.detail(visit.id), detail)
    },
  })
}
