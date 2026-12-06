import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { useFollowUps } from '@/hooks/mutations/useFollowUps'
import { useSaveAnswer } from '@/hooks/mutations/useSaveAnswer'
import { useIntakeScript } from '@/hooks/queries/useIntakeScript'
import { useVisitDetail } from '@/hooks/queries/useVisitDetail'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useLanguage } from '@/hooks/useLanguage'
import {
  INTAKE_QUESTION_PARAM,
  INTAKE_RETURN_PARAM,
  INTAKE_RETURN_REVIEW,
  paths,
} from '@/routes/paths'
import { isApiError, isNetworkError } from '@/services/api'
import type { AnswerValue, FollowUpQuestion, LanguageCode } from '@/types'
import { isSameAnswer } from '@/utils/intakeDraft'
import { hasRequestedFollowUps, rememberFollowUpsRequested } from '@/utils/intakeFollowUpMemory'
import { isLastComplaintStep, nextTarget, openingTarget, type IntakeTarget } from '@/utils/intakeNavigation'
import { toAnswerMap } from '@/utils/intakeFlow'
import { buildIntakeSteps, type IntakeStep } from '@/utils/intakeSteps'

/** The follow-up waiting screen shows only when the request takes longer than this. */
const PREPARING_DELAY_MS = 400

/** One question on screen, with everything needed to answer it and move on. */
export interface IntakeStepView {
  step: IntakeStep
  /** 1-based position and number of steps, for the progress bar. */
  position: number
  total: number
  /** True when this step opens a new section. */
  sectionStart: boolean
  saved: AnswerValue | undefined
  language: LanguageCode
  /** Saving, or fetching follow-ups, after the patient moved on. */
  busy: boolean
  saveError: 'offline' | 'generic' | null
  /** Null on the first step of a normal run. */
  back: (() => void) | null
  /** Saves `value` (unless it is already the saved answer) and moves on. */
  submit: (value: AnswerValue) => void
  /** Moves on without saving. */
  skip: () => void
}

export type IntakeRun =
  | { status: 'loading' }
  | { status: 'missing' }
  | { status: 'failed'; offline: boolean; retry: () => void }
  | { status: 'preparing' }
  | { status: 'ready'; view: IntakeStepView }

/**
 * Runs the interview for one visit. The address (`?q=`) names the step on screen; this hook
 * works out the steps, keeps the address valid, saves answers, asks for follow-ups once,
 * and moves to the next step or the review screen.
 */
export function useIntakeRun(visitId: string): IntakeRun {
  const { language } = useLanguage()
  const navigate = useAppNavigate()
  const [params] = useSearchParams()
  const questionId = params.get(INTAKE_QUESTION_PARAM)
  const returnToReview = params.get(INTAKE_RETURN_PARAM) === INTAKE_RETURN_REVIEW

  const script = useIntakeScript(language)
  const detail = useVisitDetail(visitId, 'patient')
  const saveAnswer = useSaveAnswer(visitId)
  const followUps = useFollowUps(visitId)

  const [busy, setBusy] = useState(false)
  const busyRef = useRef(false)
  const [preparing, setPreparing] = useState(false)
  const [saveError, setSaveError] = useState<{ stepId: string; offline: boolean } | null>(null)

  // The waiting screen stays up until the address moves on, so the old question never flashes
  // back in between.
  const [shownQuestion, setShownQuestion] = useState(questionId)
  if (shownQuestion !== questionId) {
    setShownQuestion(questionId)
    setPreparing(false)
  }

  const answers = useMemo(() => toAnswerMap(detail.data?.answers ?? []), [detail.data])
  const steps = useMemo(
    () => (script.data && detail.data ? buildIntakeSteps(script.data, detail.data.followUps, answers) : null),
    [script.data, detail.data, answers],
  )
  const index = steps?.findIndex((step) => step.id === questionId) ?? -1
  const status = detail.data?.visit.status

  const go = (target: IntakeTarget, options: { replace?: boolean; direction?: 'back' } = {}) => {
    const to =
      target.to === 'review'
        ? paths.review(visitId)
        : paths.intake(visitId, { question: target.stepId, returnToReview: target.returnToReview })
    navigate(to, options)
  }

  // Keep the address on a real step: a finished visit goes to its token, a missing or
  // unknown question to the first unanswered one.
  const landing = steps && index === -1 ? openingTarget(steps, answers) : null
  const landingTo =
    status !== undefined && status !== 'intake'
      ? paths.done(visitId)
      : landing?.to === 'review'
        ? paths.review(visitId)
        : landing
          ? paths.intake(visitId, { question: landing.stepId })
          : null
  useEffect(() => {
    if (landingTo) navigate(landingTo, { replace: true })
  }, [landingTo, navigate])

  if (detail.error && (isApiError(detail.error, 404) || isApiError(detail.error, 403))) return { status: 'missing' }
  const loadError = detail.error ?? script.error
  if (loadError) {
    return {
      status: 'failed',
      offline: isNetworkError(loadError),
      retry: () => {
        if (detail.error) void detail.refetch()
        if (script.error) void script.refetch()
      },
    }
  }
  if (preparing) return { status: 'preparing' }
  if (!steps || !script.data || !detail.data || landingTo || index === -1) return { status: 'loading' }

  const loadedScript = script.data
  const loadedDetail = detail.data
  const step = steps[index]

  const requestFollowUps = async (): Promise<FollowUpQuestion[]> => {
    rememberFollowUpsRequested(visitId)
    const timer = window.setTimeout(() => setPreparing(true), PREPARING_DELAY_MS)
    try {
      return (await followUps.mutateAsync()).questions
    } catch {
      // Follow-ups are a bonus: without them the interview simply carries on.
      return loadedDetail.followUps
    } finally {
      window.clearTimeout(timer)
    }
  }

  const advance = async (value: AnswerValue | null) => {
    if (busyRef.current) return
    busyRef.current = true
    setBusy(true)
    setSaveError(null)
    try {
      let nextAnswers = answers
      if (value && !isSameAnswer(answers[step.id], value)) {
        await saveAnswer.mutateAsync({ questionId: step.id, value })
        nextAnswers = { ...answers, [step.id]: value }
      }
      let questions = loadedDetail.followUps
      let after = buildIntakeSteps(loadedScript, questions, nextAnswers)
      const alreadyAsked = questions.length > 0 || hasRequestedFollowUps(visitId)
      if (!alreadyAsked && isLastComplaintStep(after, step.id)) {
        questions = await requestFollowUps()
        after = buildIntakeSteps(loadedScript, questions, nextAnswers)
      }
      go(nextTarget({ before: steps, after, currentId: step.id, answers: nextAnswers, returnToReview }))
    } catch (error) {
      setSaveError({ stepId: step.id, offline: isNetworkError(error) })
    } finally {
      busyRef.current = false
      setBusy(false)
    }
  }

  const previous = steps[index - 1]
  const back = returnToReview
    ? () => navigate(paths.review(visitId), { direction: 'back' })
    : previous
      ? () => go({ to: 'step', stepId: previous.id, returnToReview: false }, { direction: 'back' })
      : null

  return {
    status: 'ready',
    view: {
      step,
      position: index + 1,
      total: steps.length,
      sectionStart: index === 0 || previous?.section !== step.section,
      saved: answers[step.id],
      language,
      busy,
      saveError: saveError?.stepId === step.id ? (saveError.offline ? 'offline' : 'generic') : null,
      back,
      submit: (value) => void advance(value),
      skip: () => void advance(null),
    },
  }
}
