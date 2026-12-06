import type { AnswerValue } from '@/types'
import type { IntakeStep } from '@/utils/intakeSteps'

/** Scale questions run from 0 to 10 unless the script says otherwise. */
const DEFAULT_SCALE_MAX = 10

/**
 * A saved answer as words in the patient's language, for showing back to them.
 * Choices become their option labels (never ids). Returns null when there is nothing to show.
 */
export function answerText(step: IntakeStep, value: AnswerValue | undefined): string | null {
  if (!value) return null
  switch (value.kind) {
    case 'choice': {
      const options: ReadonlyArray<{ id: string; label: string }> = step.question.options ?? []
      const labels = value.optionIds.flatMap((id) => options.find((option) => option.id === id)?.label ?? [])
      return labels.length > 0 ? labels.join(', ') : null
    }
    case 'scale': {
      const max = (step.type === 'script' ? step.question.max : undefined) ?? DEFAULT_SCALE_MAX
      return `${value.value} / ${max}`
    }
    case 'number':
      return String(value.value)
    case 'text':
      return value.text.trim() || null
  }
}
