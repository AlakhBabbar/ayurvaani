import { useMutation, useQueryClient } from '@tanstack/react-query'
import { requireActor, useActor } from '@/hooks/useActor'
import { saveAnswer } from '@/services/api'
import type { AnswerValue } from '@/types'
import { updateCachedVisit } from './visitCache'

export interface SaveAnswerVariables {
  questionId: string
  value: AnswerValue
}

/** Saves one answer and writes it into the cached VisitDetail. */
export function useSaveAnswer(visitId: string) {
  const actor = useActor('patient')
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ questionId, value }: SaveAnswerVariables) =>
      saveAnswer(visitId, questionId, { value }, requireActor(actor)),
    onSuccess: (answer) =>
      updateCachedVisit(queryClient, visitId, (detail) => ({
        ...detail,
        answers: [...detail.answers.filter((saved) => saved.questionId !== answer.questionId), answer].sort(
          (first, second) => first.order - second.order,
        ),
      })),
  })
}
