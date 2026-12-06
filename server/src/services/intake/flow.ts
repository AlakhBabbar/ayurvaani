import { TEXT_ANSWER_MAX_LENGTH } from '../../constants/app'
import { INTAKE_SCRIPT } from '../../content/intake/script'
import { intakeStrings } from '../../content/intake/strings'
import type { AnswerMap, AnswerValue } from '../../types'
import type { ScriptQuestion } from '../../types/intakeScript'

/** Looks up a fixed question by id. */
export function findScriptQuestion(questionId: string): ScriptQuestion | undefined {
  return INTAKE_SCRIPT.find((question) => question.id === questionId)
}

/**
 * The fixed questions this patient should see, in order, given what they have answered so far.
 * A question whose showIf points at a hidden question is hidden too, so a stale answer to a
 * question the patient can no longer see never opens a branch.
 */
export function getVisibleQuestions(answers: AnswerMap): ScriptQuestion[] {
  const visible: ScriptQuestion[] = []
  const visibleIds = new Set<string>()
  for (const question of INTAKE_SCRIPT) {
    if (question.showIf) {
      const { questionId, anyOf } = question.showIf
      const answer = answers[questionId]
      const shown =
        visibleIds.has(questionId) &&
        answer?.kind === 'choice' &&
        answer.optionIds.some((optionId) => anyOf.includes(optionId))
      if (!shown) continue
    }
    visible.push(question)
    visibleIds.add(question.id)
  }
  return visible
}

function isWholeNumberInRange(question: ScriptQuestion, value: number): boolean {
  if (!Number.isInteger(value)) return false
  if (question.min !== undefined && value < question.min) return false
  if (question.max !== undefined && value > question.max) return false
  return true
}

/** True when the value is a complete, in-range answer for the question. */
export function isAnswerValid(question: ScriptQuestion, value: AnswerValue): boolean {
  switch (question.kind) {
    case 'single':
    case 'multi': {
      if (value.kind !== 'choice') return false
      const options = question.options ?? []
      const picked = options.filter((option) => value.optionIds.includes(option.id))
      // Every id must be a known option, with no repeats.
      if (picked.length === 0 || picked.length !== value.optionIds.length) return false
      if (question.kind === 'single') return picked.length === 1
      return picked.length === 1 || picked.every((option) => !option.exclusive)
    }
    case 'scale':
    case 'number':
      return value.kind === question.kind && isWholeNumberInRange(question, value.value)
    case 'text': {
      if (value.kind !== 'text') return false
      const text = value.text.trim()
      return text.length > 0 && text.length <= TEXT_ANSWER_MAX_LENGTH
    }
  }
}

/** The question in English, for the doctor. */
export function describeQuestion(question: ScriptQuestion): string {
  return intakeStrings[question.promptKey]
}

/** The answer in plain English for the doctor, e.g. "Fever, Cough" or "7 out of 10". */
export function describeAnswer(question: ScriptQuestion, value: AnswerValue): string {
  switch (value.kind) {
    case 'choice':
      return value.optionIds
        .map((optionId) => {
          const option = question.options?.find((entry) => entry.id === optionId)
          return option ? intakeStrings[option.labelKey] : optionId
        })
        .join(', ')
    case 'scale':
      return `${value.value} out of ${question.max ?? 10}`
    case 'number':
      return String(value.value)
    case 'text':
      return value.text
  }
}
