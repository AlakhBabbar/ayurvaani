import { useEffect, useMemo } from 'react'
import { useSubmitVisit } from '@/hooks/mutations/useSubmitVisit'
import { useIntakeScript } from '@/hooks/queries/useIntakeScript'
import { useVisitDetail } from '@/hooks/queries/useVisitDetail'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useLanguage } from '@/hooks/useLanguage'
import { paths } from '@/routes/paths'
import { isApiError, isNetworkError } from '@/services/api'
import type { AnswerMap } from '@/types'
import { toAnswerMap } from '@/utils/intakeFlow'
import { buildIntakeSteps, type IntakeStep } from '@/utils/intakeSteps'

/** Why sending to the doctor failed: a required answer is missing, no connection, or anything else. */
export type SendFailure = 'missing' | 'offline' | 'generic'

export interface ReviewState {
  /** `loading` also covers the moment of redirecting away from a visit that was already sent. */
  phase: 'loading' | 'error' | 'ready'
  loadError: unknown
  retry(): void
  steps: IntakeStep[]
  answers: AnswerMap
  send(): void
  sending: boolean
  sendFailure: SendFailure | null
  /** First question the server says still needs an answer, when `sendFailure` is `missing`. */
  missingQuestionId: string | null
}

/**
 * Everything the review screen needs: the questions that apply to this patient with their
 * answers, and sending the visit to the doctor. A visit that is no longer being answered
 * goes straight to the token screen.
 */
export function useReview(visitId: string): ReviewState {
  const { language } = useLanguage()
  const script = useIntakeScript(language)
  const detail = useVisitDetail(visitId, 'patient')
  const submit = useSubmitVisit(visitId)
  const navigate = useAppNavigate()

  const answers = useMemo(() => toAnswerMap(detail.data?.answers ?? []), [detail.data])
  const steps = useMemo(
    () => (script.data && detail.data ? buildIntakeSteps(script.data, detail.data.followUps, answers) : []),
    [script.data, detail.data, answers],
  )

  // Only while nothing is being sent: a successful send navigates by itself below.
  const visitStatus = detail.data?.visit.status
  const submitIdle = submit.isIdle
  useEffect(() => {
    if (visitStatus && visitStatus !== 'intake' && submitIdle) {
      navigate(paths.done(visitId), { replace: true })
    }
  }, [visitStatus, submitIdle, navigate, visitId])

  const loadError = detail.error ?? script.error
  const phase =
    loadError !== null
      ? 'error'
      : script.data && detail.data && visitStatus === 'intake'
        ? 'ready'
        : 'loading'

  const missingQuestionId = isApiError(submit.error, 400) ? firstMissing(steps, submit.error.fields) : null
  const sendFailure: SendFailure | null = !submit.isError
    ? null
    : missingQuestionId
      ? 'missing'
      : isNetworkError(submit.error)
        ? 'offline'
        : 'generic'

  return {
    phase,
    loadError,
    retry: () => {
      void script.refetch()
      void detail.refetch()
    },
    steps,
    answers,
    send: () =>
      submit.mutate(undefined, {
        onSuccess: () => navigate(paths.done(visitId), { replace: true }),
      }),
    sending: submit.isPending,
    sendFailure,
    missingQuestionId,
  }
}

/** The first missing question in interview order; falls back to any id the server named. */
function firstMissing(steps: IntakeStep[], fields: Record<string, string>): string | null {
  return steps.find((step) => step.id in fields)?.id ?? Object.keys(fields)[0] ?? null
}
