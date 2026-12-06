import { Button } from '@/components/ui/Button'
import { useT } from '@/hooks/useT'

type ReviewRowProps = {
  question: string
  /** The answer in words, or null when the question was skipped. */
  answer: string | null
  onEdit: () => void
}

/** One question and the patient's answer, with a link to change it. */
export function ReviewRow({ question, answer, onEdit }: ReviewRowProps) {
  const { t } = useT('finish')
  const { t: c } = useT('common')
  const answered = answer !== null
  return (
    <li className="flex items-start gap-3 py-4 ps-5 pe-3">
      <div className="min-w-0 flex-1">
        <p className="text-base break-words text-ink-soft">{question}</p>
        {answered ? (
          <p className="mt-1 text-lg font-medium break-words whitespace-pre-line text-ink">{answer}</p>
        ) : (
          <p className="mt-1 text-lg text-ink-faint">{t('review.notAnswered')}</p>
        )}
      </div>
      <Button
        variant="ghost"
        className="shrink-0"
        aria-label={answered ? t('review.changeFor', { question }) : t('review.answerFor', { question })}
        onClick={onEdit}
      >
        {answered ? c('action.edit') : t('review.answer')}
      </Button>
    </li>
  )
}
