import type { AnswerMap, AnswerValue, RedFlag, Sex, VisitPriority } from '../types'
import { PRIORITY_RANK } from '../types'
import { getVisibleQuestions } from './intake/flow'
import { TRIAGE_RULES } from './triage/rules'

export interface TriageInput {
  answers: AnswerMap
  age: number | null
  sex: Sex | null
}

export interface TriageResult {
  priority: VisitPriority
  redFlags: RedFlag[]
}

/**
 * Checks the answers against fixed danger-sign rules and decides how soon the patient
 * should be seen. Rules only: the AI never decides priority.
 */
export function evaluateTriage(input: TriageInput): TriageResult {
  // Only answers to questions the patient can still see count, so switching the main
  // complaint drops the danger signs given for the old one.
  const answers: Record<string, AnswerValue> = {}
  for (const question of getVisibleQuestions(input.answers)) {
    const answer = input.answers[question.id]
    if (answer) answers[question.id] = answer
  }

  const redFlags: RedFlag[] = TRIAGE_RULES.filter((rule) =>
    rule.matches({ ...input, answers }),
  ).map(({ ruleId, severity, label }) => ({ ruleId, severity, label }))

  let priority: VisitPriority = 'routine'
  for (const flag of redFlags) {
    if (PRIORITY_RANK[flag.severity] < PRIORITY_RANK[priority]) priority = flag.severity
  }
  return { priority, redFlags }
}
