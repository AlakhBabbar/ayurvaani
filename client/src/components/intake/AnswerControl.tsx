import type { IntakeOption } from '@/types'
import type { IntakeDraft } from '@/utils/intakeDraft'
import { ChoiceAnswer } from './answers/ChoiceAnswer'
import { NumberAnswer } from './answers/NumberAnswer'
import { ScaleAnswer } from './answers/ScaleAnswer'
import { TextAnswer } from './answers/TextAnswer'

export interface AnswerControlProps {
  draft: IntakeDraft
  onDraft: (draft: IntakeDraft) => void
  multi: boolean
  options: IntakeOption[]
  onPick: (optionId: string) => void
  min: number
  max: number
  prompt: string
  headingId: string
  /** Enter in the number field. */
  onEnter: () => void
  /** Stops the read-aloud before the microphone listens. */
  onListen: () => void
}

/** The control that fits the draft's kind of answer. */
export function AnswerControl({
  draft,
  onDraft,
  multi,
  options,
  onPick,
  min,
  max,
  prompt,
  headingId,
  onEnter,
  onListen,
}: AnswerControlProps) {
  switch (draft.kind) {
    case 'choice':
      return (
        <ChoiceAnswer
          mode={multi ? 'multi' : 'single'}
          options={options}
          selected={draft.optionIds}
          onPick={onPick}
          labelledBy={headingId}
        />
      )
    case 'scale':
      return (
        <ScaleAnswer
          label={prompt}
          min={min}
          max={max}
          value={draft.value}
          onChange={(value) => onDraft({ kind: 'scale', value })}
        />
      )
    case 'number':
      return (
        <NumberAnswer
          text={draft.text}
          min={min}
          max={max}
          onChange={(text) => onDraft({ kind: 'number', text })}
          onEnter={onEnter}
        />
      )
    case 'text':
      return (
        <TextAnswer text={draft.text} onChange={(text) => onDraft({ kind: 'text', text })} onListen={onListen} />
      )
  }
}
