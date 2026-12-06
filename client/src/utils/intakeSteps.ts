import type {
  AnswerMap,
  FollowUpQuestion,
  IntakeQuestion,
  IntakeScript,
  IntakeSection,
} from '@/types'
import { getVisibleQuestions } from '@/utils/intakeFlow'

/** One screen of the interview: a fixed question or a follow-up written for this visit. */
export type IntakeStep =
  | { type: 'script'; id: string; section: IntakeQuestion['section']; question: IntakeQuestion }
  | { type: 'followup'; id: string; section: 'followup'; question: FollowUpQuestion }

/** Order the sections are asked in. */
export const SECTION_ORDER: readonly IntakeSection[] = [
  'basics',
  'complaint',
  'followup',
  'history',
  'ayurveda',
]

/**
 * The questions this patient goes through, in order, given their answers so far:
 * the fixed questions that apply to them, with the follow-ups placed right after
 * the complaint questions.
 */
export function buildIntakeSteps(
  script: IntakeScript,
  followUps: FollowUpQuestion[],
  answers: AnswerMap,
): IntakeStep[] {
  const fixed: IntakeStep[] = getVisibleQuestions(script.questions, answers).map((question) => ({
    type: 'script',
    id: question.id,
    section: question.section,
    question,
  }))
  const extra: IntakeStep[] = followUps.map((question) => ({
    type: 'followup',
    id: question.id,
    section: 'followup',
    question,
  }))
  const afterComplaint = fixed.findLastIndex((step) => step.section === 'complaint') + 1
  return [...fixed.slice(0, afterComplaint), ...extra, ...fixed.slice(afterComplaint)]
}
