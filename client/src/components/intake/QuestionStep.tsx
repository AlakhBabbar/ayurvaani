import { useEffect, useEffectEvent, useId, useState } from 'react'
import { Screen } from '@/components/ui/Screen'
import type { IntakeStepView } from '@/hooks/intake/useIntakeRun'
import { useReadAloud } from '@/hooks/useReadAloud'
import {
  draftFromAnswer,
  draftToValue,
  isStepRequired,
  stepBounds,
  stepOptions,
  toggleMultiOption,
  type IntakeDraft,
} from '@/utils/intakeDraft'
import { questionSpeech } from '@/utils/intakeSpeech'
import { matchSpokenDigits, matchSpokenOption } from '@/utils/intakeVoiceMatch'
import { AnswerControl } from './AnswerControl'
import { IntakeHeader } from './IntakeHeader'
import { QuestionPrompt } from './QuestionPrompt'
import { StepFooter } from './StepFooter'
import { VoiceAnswer } from './VoiceAnswer'

/** Pause after a single choice tap, so the patient sees the selection before the screen moves on. */
const AUTO_ADVANCE_MS = 250

export interface QuestionStepProps {
  view: IntakeStepView
}

/**
 * One question screen. Holds the unsaved entry for this question; render it with
 * `key={step.id}` so the entry starts fresh from the saved answer on every question.
 */
export function QuestionStep({ view }: QuestionStepProps) {
  const { step, saved, busy } = view
  const kind = step.question.kind
  const hint = step.type === 'script' ? step.question.hint : undefined
  const options = stepOptions(step)
  const { min, max } = stepBounds(step)
  const headingId = useId()

  const [draft, setDraft] = useState<IntakeDraft>(() => draftFromAnswer(kind, saved))
  const value = draftToValue(draft, step, view.language)
  // A fresh object per tap, so tapping the same tile again after a failed save retries.
  const [pendingTap, setPendingTap] = useState<{ optionId: string } | null>(null)

  const choices = kind === 'single' || kind === 'multi' ? options.map((option) => option.label) : []
  const readAloud = useReadAloud(questionSpeech(step.question.prompt, hint, choices))

  const submitTap = useEffectEvent((optionId: string) => view.submit({ kind: 'choice', optionIds: [optionId] }))
  useEffect(() => {
    if (!pendingTap) return
    const timer = window.setTimeout(() => submitTap(pendingTap.optionId), AUTO_ADVANCE_MS)
    return () => window.clearTimeout(timer)
  }, [pendingTap])

  const pick = (optionId: string) => {
    if (busy || draft.kind !== 'choice') return
    if (kind === 'multi') {
      setDraft({ kind: 'choice', optionIds: toggleMultiOption(draft.optionIds, optionId, options) })
      return
    }
    setDraft({ kind: 'choice', optionIds: [optionId] })
    setPendingTap({ optionId })
  }

  const hear = (heard: string): boolean => {
    if (draft.kind === 'choice') {
      const optionId = matchSpokenOption(heard, options)
      if (optionId && !(kind === 'multi' && draft.optionIds.includes(optionId))) pick(optionId)
      return optionId !== null
    }
    const digits = matchSpokenDigits(heard)
    if (digits === null) return false
    if (draft.kind === 'number') setDraft({ kind: 'number', text: digits })
    if (draft.kind === 'scale') {
      const number = Number(digits)
      if (number < min || number > max) return false
      setDraft({ kind: 'scale', value: number })
    }
    return true
  }

  const next = () => {
    if (value) view.submit(value)
  }

  return (
    <Screen
      header={
        <IntakeHeader
          onBack={view.back}
          position={view.position}
          total={view.total}
          soundSupported={readAloud.supported}
          muted={readAloud.muted}
          onToggleMuted={readAloud.toggleMuted}
        />
      }
      footer={
        <StepFooter
          autoAdvance={kind === 'single'}
          required={isStepRequired(step)}
          hasSaved={saved !== undefined}
          canSubmit={value !== null}
          busy={busy}
          error={view.saveError}
          onNext={next}
          onSkip={view.skip}
        />
      }
    >
      <QuestionPrompt
        headingId={headingId}
        prompt={step.question.prompt}
        hint={hint}
        section={view.sectionStart ? step.section : null}
        speechSupported={readAloud.supported}
        speaking={readAloud.speaking}
        onListen={readAloud.replay}
      />
      <div className="mt-6">
        <AnswerControl
          draft={draft}
          onDraft={setDraft}
          multi={kind === 'multi'}
          options={options}
          onPick={pick}
          min={min}
          max={max}
          prompt={step.question.prompt}
          headingId={headingId}
          onEnter={next}
          onListen={readAloud.stop}
        />
      </div>
      {draft.kind !== 'text' && <VoiceAnswer onHeard={hear} onStart={readAloud.stop} />}
    </Screen>
  )
}
