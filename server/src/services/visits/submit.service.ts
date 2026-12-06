import { deleteAnswers, listAnswers } from '../../repositories/answers.repo'
import { submitVisitWithToken } from '../../repositories/visits.repo'
import { PRIORITY_RANK } from '../../types'
import type { Visit } from '../../types'
import type { Actor } from '../../types/express'
import { invalid } from '../../utils/errors'
import { hospitalDay, now } from '../../utils/time'
import { assignDoctor } from '../assignment.service'
import { getVisibleQuestions } from '../intake/flow'
import { generateVisitSummary } from '../summary.service'
import { evaluateTriage } from '../triage.service'
import { loadOwnVisit } from './access'
import { formatToken, missingRequired, staleScriptAnswers, toAnswerMap } from './rules'

/**
 * Sends the calling patient's answers to the queue: checks nothing required is missing, runs
 * triage, hands out the day's token, then starts the case sheet and the doctor assignment. A second call returns the visit as it is.
 */
export async function submitVisit(actor: Actor, visitId: string): Promise<Visit> {
  const visit = await loadOwnVisit(actor, visitId)
  if (visit.status !== 'intake') return visit

  const saved = await listAnswers(visitId)
  const answers = toAnswerMap(saved)
  const visible = getVisibleQuestions(answers)
  const missing = missingRequired(visible, answers)
  if (missing.length > 0) {
    throw invalid(
      'Some questions still need an answer.',
      Object.fromEntries(missing.map((id) => [id, 'This question needs an answer.'])),
    )
  }

  // A changed answer can make earlier questions no longer apply; their answers are dropped
  // so the doctor only reads what belongs to this visit.
  const stale = staleScriptAnswers(saved, visible)
  if (stale.length > 0) await deleteAnswers(visitId, stale)

  const triage = evaluateTriage({ answers, age: visit.patient.age, sex: visit.patient.sex })
  const day = hospitalDay()
  const result = await submitVisitWithToken(visitId, day, (tokenNumber, current) => ({
    status: 'waiting',
    priority: triage.priority,
    priorityRank: PRIORITY_RANK[triage.priority],
    redFlags: triage.redFlags,
    token: formatToken(tokenNumber),
    tokenDate: day,
    submittedAt: now(),
    summary: { ...current.summary, status: 'pending' },
  }))

  if (result.submitted) {
    generateVisitSummary(visitId).catch((error: unknown) => {
      console.error('Case sheet could not be written for visit', visitId, error)
    })
    assignDoctor(visitId).catch((error: unknown) => {
      console.error('Doctor could not be assigned for visit', visitId, error)
    })
  }
  return result.visit
}
