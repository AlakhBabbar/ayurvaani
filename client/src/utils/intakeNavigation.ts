import type { AnswerMap } from '@/types'
import type { IntakeStep } from '@/utils/intakeSteps'

/** Where the question screen goes after a question is answered or skipped. */
export type IntakeTarget = { to: 'step'; stepId: string; returnToReview: boolean } | { to: 'review' }

/** The first step at or after `fromIndex` that has no saved answer. */
export function firstUnansweredStep(
  steps: readonly IntakeStep[],
  answers: AnswerMap,
  fromIndex = 0,
): IntakeStep | undefined {
  return steps.slice(fromIndex).find((step) => answers[step.id] === undefined)
}

/** Where to land when the address names no step (or one that does not apply). */
export function openingTarget(steps: readonly IntakeStep[], answers: AnswerMap): IntakeTarget {
  const step = firstUnansweredStep(steps, answers)
  return step ? { to: 'step', stepId: step.id, returnToReview: false } : { to: 'review' }
}

/** True when `step` is the last complaint question in `steps`. */
export function isLastComplaintStep(steps: readonly IntakeStep[], stepId: string): boolean {
  const last = steps.findLast((step) => step.section === 'complaint')
  return last?.id === stepId
}

function sameIds(first: readonly IntakeStep[], second: readonly IntakeStep[]): boolean {
  return first.length === second.length && first.every((step, index) => step.id === second[index].id)
}

/**
 * Where to go after leaving `currentId`. `before` is the step list when the question was
 * shown, `after` the list once the answer (and any follow-ups) are in.
 * Normal run: the next step in `after`, or review after the last one.
 * Opened from review: back to review, unless the answer changed which questions exist; then
 * the normal run carries on from the next unanswered step.
 */
export function nextTarget(options: {
  before: readonly IntakeStep[]
  after: readonly IntakeStep[]
  currentId: string
  answers: AnswerMap
  returnToReview: boolean
}): IntakeTarget {
  const { before, after, currentId, answers, returnToReview } = options
  const index = after.findIndex((step) => step.id === currentId)
  if (returnToReview) {
    if (sameIds(before, after)) return { to: 'review' }
    const open = firstUnansweredStep(after, answers, index + 1)
    return open ? { to: 'step', stepId: open.id, returnToReview: false } : { to: 'review' }
  }
  const next = after[index + 1]
  return next ? { to: 'step', stepId: next.id, returnToReview: false } : { to: 'review' }
}
