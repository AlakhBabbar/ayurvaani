import { FOLLOW_UP_ID_PREFIX } from '../../content/intake/ids'
import { TEXT_ANSWER_MAX_LENGTH } from '../../constants/app'
import type {
  Answer,
  AnswerMap,
  AnswerValue,
  FollowUpQuestion,
  UpdateVisitBody,
  VisitStatus,
} from '../../types'
import type { ScriptQuestion } from '../../types/intakeScript'
import { conflict, forbidden, invalid } from '../../utils/errors'

/** Small pure rules behind the visit endpoints, kept free of the database so they can be tested. */

/** The parts of a fixed question these rules look at. */
type ScriptStep = Pick<ScriptQuestion, 'id' | 'section' | 'required'>

/** "A-042": letter A, a dash, the day's number padded to three digits. */
export function formatToken(tokenNumber: number): string {
  return `A-${String(tokenNumber).padStart(3, '0')}`
}

/** Fixed questions are spaced 100 apart so follow-ups can slot in between. */
export function scriptAnswerOrder(script: readonly ScriptStep[], questionId: string): number {
  return script.findIndex((question) => question.id === questionId) * 100
}

/** Follow-ups sit right after the last complaint question. */
export function followUpAnswerOrder(script: readonly ScriptStep[], followUpNumber: number): number {
  const lastComplaint = script.findLastIndex((question) => question.section === 'complaint')
  return Math.max(lastComplaint, 0) * 100 + followUpNumber
}

/** The n of `followup.n`; falls back to the question's position when the id has no number. */
export function followUpNumber(questions: readonly FollowUpQuestion[], questionId: string): number {
  const parsed = Number.parseInt(questionId.slice(FOLLOW_UP_ID_PREFIX.length), 10)
  return Number.isInteger(parsed) && parsed > 0
    ? parsed
    : questions.findIndex((question) => question.id === questionId) + 1
}

/** Checks an answer to an AI follow-up and returns the value to store with its English display. */
export function checkFollowUpAnswer(
  question: FollowUpQuestion,
  value: AnswerValue,
): { value: AnswerValue; display: string } {
  if (question.kind === 'single') {
    const option =
      value.kind === 'choice' && value.optionIds.length === 1
        ? question.options?.find((candidate) => candidate.id === value.optionIds[0])
        : undefined
    if (!option) throw invalid('Please pick one of the options.', { value: 'Pick one option.' })
    return { value, display: option.labelEn }
  }
  const text = value.kind === 'text' ? value.text.trim() : ''
  if (value.kind !== 'text' || text.length < 1 || text.length > TEXT_ANSWER_MAX_LENGTH) {
    throw invalid('Please give a short answer.', { value: 'Enter some text.' })
  }
  return { value: { ...value, text }, display: text }
}

export function toAnswerMap(answers: readonly Answer[]): AnswerMap {
  return Object.fromEntries(answers.map((answer) => [answer.questionId, answer.value]))
}

/** Ids of required questions the patient should see but has not answered. */
export function missingRequired(visible: readonly ScriptStep[], answers: AnswerMap): string[] {
  return visible
    .filter((question) => question.required && !(question.id in answers))
    .map((question) => question.id)
}

/** Ids of saved answers to fixed questions the patient no longer sees (an earlier answer changed). */
export function staleScriptAnswers(
  saved: readonly Answer[],
  visible: readonly ScriptStep[],
): string[] {
  const visibleIds = new Set(visible.map((question) => question.id))
  return saved
    .filter((answer) => answer.source === 'script' && !visibleIds.has(answer.questionId))
    .map((answer) => answer.questionId)
}

export type StatusMove = 'claim' | 'complete' | 'handBack'

export interface DoctorUpdatePlan {
  move: StatusMove | null
  notes: string | undefined
}

/**
 * Decides what a doctor's PATCH does to a visit, or throws when it is not allowed.
 * waiting -> in_consultation claims; in_consultation -> completed completes;
 * in_consultation -> waiting hands back. Only the holder may complete, hand back or write notes.
 */
export function planDoctorUpdate(
  visit: { status: VisitStatus; doctorId: string | null },
  change: UpdateVisitBody,
  doctorId: string,
): DoctorUpdatePlan {
  let move: StatusMove | null = null
  let status = visit.status
  let holder = visit.doctorId

  if (change.status !== undefined) {
    move = findMove(visit.status, change.status)
    if (!move) throw conflict(`A visit that is ${visit.status} cannot move to ${change.status}.`)
    if (move === 'claim') {
      holder = doctorId
    } else if (visit.doctorId !== doctorId) {
      throw forbidden('Another doctor is seeing this patient.')
    } else if (move === 'handBack') {
      holder = null
    }
    status = change.status
  }

  if (change.doctorNotes !== undefined) {
    if (status !== 'in_consultation' && status !== 'completed') {
      throw conflict('Notes can be written only once the visit is opened.')
    }
    if (holder !== doctorId) throw forbidden('Another doctor is seeing this patient.')
  }

  return { move, notes: change.doctorNotes }
}

function findMove(from: VisitStatus, to: VisitStatus): StatusMove | null {
  if (from === 'waiting' && to === 'in_consultation') return 'claim'
  if (from === 'in_consultation' && to === 'completed') return 'complete'
  if (from === 'in_consultation' && to === 'waiting') return 'handBack'
  return null
}
