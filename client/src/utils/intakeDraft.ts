import type { AnswerValue, IntakeOption, LanguageCode, QuestionKind } from '@/types'
import type { IntakeStep } from '@/utils/intakeSteps'

/** What the patient has entered on the current question but not saved yet. */
export type IntakeDraft =
  | { kind: 'choice'; optionIds: string[] }
  | { kind: 'scale'; value: number | null }
  | { kind: 'number'; text: string }
  | { kind: 'text'; text: string }

/** Options of a step in one shape; follow-up options have no icon. */
export function stepOptions(step: IntakeStep): IntakeOption[] {
  if (step.type === 'script') return step.question.options ?? []
  return (step.question.options ?? []).map(({ id, label }) => ({ id, label }))
}

/** Lower and upper bound of a scale or number step. A scale defaults to 0 to 10. */
export function stepBounds(step: IntakeStep): { min: number; max: number } {
  const fixed = step.type === 'script' ? step.question : undefined
  return { min: fixed?.min ?? 0, max: fixed?.max ?? (fixed?.kind === 'number' ? 999 : 10) }
}

/** Follow-ups are never required. */
export function isStepRequired(step: IntakeStep): boolean {
  return step.type === 'script' && step.question.required
}

/** The starting draft for a step: the saved answer when there is one, otherwise empty. */
export function draftFromAnswer(kind: QuestionKind, saved: AnswerValue | undefined): IntakeDraft {
  switch (kind) {
    case 'single':
    case 'multi':
      return { kind: 'choice', optionIds: saved?.kind === 'choice' ? saved.optionIds : [] }
    case 'scale':
      return { kind: 'scale', value: saved?.kind === 'scale' ? saved.value : null }
    case 'number':
      return { kind: 'number', text: saved?.kind === 'number' ? String(saved.value) : '' }
    case 'text':
      return { kind: 'text', text: saved?.kind === 'text' ? saved.text : '' }
  }
}

/** The whole number in `text` when it is within bounds, otherwise null. */
export function readNumber(text: string, min: number, max: number): number | null {
  if (!/^\d+$/.test(text)) return null
  const value = Number(text)
  return value >= min && value <= max ? value : null
}

/** The value to save for a draft, or null while the draft is not a valid answer yet. */
export function draftToValue(draft: IntakeDraft, step: IntakeStep, language: LanguageCode): AnswerValue | null {
  switch (draft.kind) {
    case 'choice':
      return draft.optionIds.length > 0 ? { kind: 'choice', optionIds: draft.optionIds } : null
    case 'scale':
      return draft.value === null ? null : { kind: 'scale', value: draft.value }
    case 'number': {
      const { min, max } = stepBounds(step)
      const value = readNumber(draft.text, min, max)
      return value === null ? null : { kind: 'number', value }
    }
    case 'text': {
      const text = draft.text.trim()
      return text ? { kind: 'text', text, language } : null
    }
  }
}

/**
 * Picks or unpicks `optionId` in a multi choice. An exclusive option ("None of these")
 * clears the others when picked, and is cleared when any other option is picked.
 */
export function toggleMultiOption(selected: readonly string[], optionId: string, options: IntakeOption[]): string[] {
  if (selected.includes(optionId)) return selected.filter((id) => id !== optionId)
  if (options.find((option) => option.id === optionId)?.exclusive) return [optionId]
  const exclusive = new Set(options.filter((option) => option.exclusive).map((option) => option.id))
  return [...selected.filter((id) => !exclusive.has(id)), optionId]
}

/** True when two answers say the same thing (choice order does not matter). */
export function isSameAnswer(saved: AnswerValue | undefined, value: AnswerValue): boolean {
  if (!saved || saved.kind !== value.kind) return false
  switch (value.kind) {
    case 'choice': {
      if (saved.kind !== 'choice' || saved.optionIds.length !== value.optionIds.length) return false
      return value.optionIds.every((id) => saved.optionIds.includes(id))
    }
    case 'scale':
    case 'number':
      return saved.kind === value.kind && saved.value === value.value
    case 'text':
      return saved.kind === 'text' && saved.text === value.text && saved.language === value.language
  }
}
