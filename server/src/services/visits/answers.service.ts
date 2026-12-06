import { COMPLAINT_IDS, FOLLOW_UP_ID_PREFIX, QUESTION_IDS } from '../../content/intake/ids'
import { INTAKE_SCRIPT } from '../../content/intake/script'
import type { AnswerDoc } from '../../models/answer.model'
import { saveAnswer } from '../../repositories/answers.repo'
import { updatePatient } from '../../repositories/patients.repo'
import { getFollowUps, updateVisit, updateVisitPatient } from '../../repositories/visits.repo'
import type { Answer, AnswerValue, FollowUpQuestion, Sex, Visit } from '../../types'
import type { Actor } from '../../types/express'
import { invalid, notFound } from '../../utils/errors'
import { now } from '../../utils/time'
import { generateFollowUps } from '../followUps.service'
import { toEnglish } from '../sarvam/translate'
import { describeAnswer, describeQuestion, findScriptQuestion, isAnswerValid } from '../intake/flow'
import { loadOwnIntakeVisit } from './access'
import {
  checkFollowUpAnswer,
  followUpAnswerOrder,
  followUpNumber,
  scriptAnswerOrder,
} from './rules'

const SEXES: readonly Sex[] = ['female', 'male', 'other']

/** Saves the calling patient's answer to one question of their visit. */
export async function saveVisitAnswer(
  actor: Actor,
  visitId: string,
  questionId: string,
  value: AnswerValue,
): Promise<Answer> {
  const visit = await loadOwnIntakeVisit(actor, visitId)
  const built = questionId.startsWith(FOLLOW_UP_ID_PREFIX)
    ? await buildFollowUpAnswer(visitId, questionId, value)
    : buildScriptAnswer(questionId, value)
  const doc = await displayInEnglish(built)
  const answer = await saveAnswer(visitId, doc)
  await copyKeyFacts(visit, doc)
  return answer
}

/** Asks for the AI follow-up questions of the calling patient's visit. */
export async function requestFollowUps(actor: Actor, visitId: string): Promise<FollowUpQuestion[]> {
  await loadOwnIntakeVisit(actor, visitId)
  return generateFollowUps(visitId)
}

function buildScriptAnswer(questionId: string, value: AnswerValue): AnswerDoc {
  const question = findScriptQuestion(questionId)
  if (!question) throw notFound('Question')
  if (!isAnswerValid(question, value)) {
    throw invalid('This answer does not fit the question.', { value: 'Not a valid answer.' })
  }
  return {
    questionId,
    section: question.section,
    source: 'script',
    prompt: describeQuestion(question),
    value,
    display: describeAnswer(question, value),
    order: scriptAnswerOrder(INTAKE_SCRIPT, questionId),
    answeredAt: now(),
  }
}

async function buildFollowUpAnswer(
  visitId: string,
  questionId: string,
  value: AnswerValue,
): Promise<AnswerDoc> {
  const followUps = await getFollowUps(visitId)
  const question = followUps.find((candidate) => candidate.id === questionId)
  if (!question) throw notFound('Question')
  const checked = checkFollowUpAnswer(question, value)
  return {
    questionId,
    section: 'followup',
    source: 'ai',
    prompt: question.promptEn,
    value: checked.value,
    display: checked.display,
    order: followUpAnswerOrder(INTAKE_SCRIPT, followUpNumber(followUps, questionId)),
    answeredAt: now(),
  }
}

/** Doctors read English: free text in another language is shown translated; `value` keeps the original. */
async function displayInEnglish(doc: AnswerDoc): Promise<AnswerDoc> {
  const { value } = doc
  if (value.kind !== 'text' || value.language === 'en') return doc
  const { english } = await toEnglish(value.text.trim(), value.language)
  return { ...doc, display: english }
}

/** Age, sex and the main complaint are copied onto the visit (and age and sex onto the patient). */
async function copyKeyFacts(visit: Visit, answer: AnswerDoc): Promise<void> {
  const { value } = answer
  const choice = value.kind === 'choice' ? value.optionIds[0] : undefined

  if (answer.questionId === QUESTION_IDS.age && value.kind === 'number') {
    await updateVisitPatient(visit.id, { age: value.value })
    await updatePatient(visit.patientId, { age: value.value })
  } else if (answer.questionId === QUESTION_IDS.sex) {
    const sex = SEXES.find((candidate) => candidate === choice)
    if (!sex) return
    await updateVisitPatient(visit.id, { sex })
    await updatePatient(visit.patientId, { sex })
  } else if (answer.questionId === QUESTION_IDS.complaint) {
    const complaintId = COMPLAINT_IDS.find((candidate) => candidate === choice)
    if (complaintId) await updateVisit(visit.id, { complaintId })
  }
}
