import { WarningCircleIcon } from '@phosphor-icons/react'
import { BottomBar } from '@/components/ui/BottomBar'
import { Button } from '@/components/ui/Button'
import type { SendFailure } from '@/hooks/finish/useReview'
import { useT } from '@/hooks/useT'

type ReviewSendBarProps = {
  sending: boolean
  failure: SendFailure | null
  onSend: () => void
  /** Opens the first question that still needs an answer. */
  onAnswerMissing: () => void
}

/**
 * The "Send to doctor" action. When sending fails, a short message appears right above it;
 * if an answer is missing, the button takes the patient to that question instead.
 */
export function ReviewSendBar({ sending, failure, onSend, onAnswerMissing }: ReviewSendBarProps) {
  const { t } = useT('finish')
  const { t: c } = useT('common')
  const message = {
    missing: t('review.missing'),
    offline: c('error.offline'),
    generic: c('error.generic'),
  }
  return (
    <BottomBar
      primary={
        <>
          {failure && (
            <p role="alert" className="flex items-start gap-2 text-base text-ink">
              <WarningCircleIcon
                size={24}
                weight="duotone"
                aria-hidden
                className={failure === 'missing' ? 'shrink-0 text-warn' : 'shrink-0 text-danger'}
              />
              {message[failure]}
            </p>
          )}
          {failure === 'missing' ? (
            <Button size="lg" fullWidth onClick={onAnswerMissing}>
              {t('review.goToMissing')}
            </Button>
          ) : (
            <Button size="lg" fullWidth loading={sending} onClick={onSend}>
              {t('review.send')}
            </Button>
          )}
        </>
      }
    />
  )
}
