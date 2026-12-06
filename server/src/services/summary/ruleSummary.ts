import type { Answer, IntakeSection, Visit, VisitSummary } from '../../types'
import { QUESTION_IDS } from '../../content/intake/ids'
import { displayAnswer } from '../../content/prompts/caseFacts'

export type SummaryFields = Pick<VisitSummary, 'chiefComplaint' | 'history' | 'keyPoints' | 'ayurvedaNotes'>

const MAX_KEY_POINTS = 6
const NOT_RECORDED = 'Not recorded.'

/** "How long have you had it?" + "3 days" -> "How long have you had it: 3 days". */
function statement(answer: Answer): string {
  return `${answer.prompt.trim().replace(/[?.:]+$/, '')}: ${displayAnswer(answer)}`
}

/** Joins parts into sentences without doubling a full stop the part already has. */
function sentences(parts: readonly string[]): string {
  return `${parts.map((part) => part.trim().replace(/\.+$/, '')).join('. ')}.`
}

function patientLine(visit: Visit): string {
  const { age, sex } = visit.patient
  const person = sex === 'female' || sex === 'male' ? sex : 'patient'
  const sexNote = sex === 'other' ? ' (sex: other)' : ''
  if (age === null && sex === null) return 'Age and sex not given'
  if (age === null) return `${person[0].toUpperCase()}${person.slice(1)}${sexNote}, age not given`
  if (sex === null) return `${age}-year-old patient, sex not given`
  return `${age}-year-old ${person}${sexNote}`
}

/** Builds the doctor's case sheet from the answers alone, with no AI. Pure. */
export function ruleSummary(visit: Visit, answers: readonly Answer[]): SummaryFields {
  const answered = answers.filter((answer) => answer.display.trim() !== '')
  const inSection = (...sections: IntakeSection[]) =>
    answered.filter(
      (answer) => sections.includes(answer.section) && answer.questionId !== QUESTION_IDS.complaint,
    )

  const main = answered.find((answer) => answer.questionId === QUESTION_IDS.complaint)
  const chiefComplaint = main ? displayAnswer(main) : NOT_RECORDED

  const symptoms = inSection('complaint', 'followup').map(statement)
  const past = inSection('history').map(statement)
  const history = sentences([patientLine(visit), ...symptoms, ...past])

  const keyPoints = [
    ...visit.redFlags.map((flag) => `Red flag (${flag.severity}): ${flag.label}`),
    ...symptoms,
  ].slice(0, MAX_KEY_POINTS)

  const ayurveda = inSection('ayurveda').map(statement)
  const ayurvedaNotes = ayurveda.length > 0 ? sentences(ayurveda) : NOT_RECORDED

  return { chiefComplaint, history, keyPoints, ayurvedaNotes }
}
