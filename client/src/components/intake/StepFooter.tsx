import { WarningCircleIcon } from '@phosphor-icons/react'
import { BottomBar } from '@/components/ui/BottomBar'
import { Button } from '@/components/ui/Button'
import { useT } from '@/hooks/useT'

export interface StepFooterProps {
  /** Single choice questions move on by themselves when a tile is tapped. */
  autoAdvance: boolean
  required: boolean
  /** The question already has a saved answer. */
  hasSaved: boolean
  /** The current entry is a valid answer. */
  canSubmit: boolean
  busy: boolean
  error: 'offline' | 'generic' | null
  onNext: () => void
  onSkip: () => void
}

/**
 * Bottom actions of a question: Next for answers that need it, a quiet Skip for questions that
 * are not required, and the save error right above them. For single choice questions only
 * Skip, or Next once an answer is saved, so a returning patient can move on without re-tapping.
 */
export function StepFooter({ autoAdvance, required, hasSaved, canSubmit, busy, error, onNext, onSkip }: StepFooterProps) {
  const { t } = useT('common')
  const next = (
    <Button size="lg" fullWidth disabled={!canSubmit} loading={busy} onClick={onNext}>
      {t('action.next')}
    </Button>
  )
  const skip = required ? null : (
    <Button variant="ghost" size="lg" fullWidth disabled={busy} onClick={onSkip}>
      {t('action.skip')}
    </Button>
  )
  const primary = autoAdvance ? (hasSaved ? next : skip) : next
  const secondary = autoAdvance ? null : skip
  const message = error && (
    <p role="alert" className="flex items-start gap-2 text-base text-danger">
      <WarningCircleIcon size={20} aria-hidden className="mt-0.5 shrink-0" />
      <span>{t(error === 'offline' ? 'error.offline' : 'error.generic')}</span>
    </p>
  )
  if (!primary && !message) return null
  return (
    <BottomBar
      primary={
        <>
          {message}
          {primary}
        </>
      }
      secondary={secondary}
    />
  )
}
