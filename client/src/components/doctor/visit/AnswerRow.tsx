import { Badge } from '@/components/ui/Badge'
import { getLanguage } from '@/constants/languages'
import { useT } from '@/hooks/useT'
import type { Answer } from '@/types'

export interface AnswerRowProps {
  answer: Answer
}

/** One question and its answer. Free text in another language keeps its script and says which language it is. */
export function AnswerRow({ answer }: AnswerRowProps) {
  const { t } = useT('doctorVisit')
  const { value } = answer
  const otherLanguage = value.kind === 'text' && value.language !== 'en' ? getLanguage(value.language) : null

  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
      <dt className="flex flex-wrap items-start gap-x-2 gap-y-1 text-sm text-ink-soft sm:text-base">
        <span>{answer.prompt}</span>
        {answer.source === 'ai' && <Badge>{t('answers.followUp')}</Badge>}
      </dt>
      <dd className="flex flex-wrap items-start gap-x-2 gap-y-1 text-base text-ink">
        {otherLanguage ? (
          <>
            <span lang={otherLanguage.tag} dir={otherLanguage.dir} className="whitespace-pre-line">
              {answer.display}
            </span>
            <Badge>{otherLanguage.englishName}</Badge>
          </>
        ) : (
          <span className="whitespace-pre-line">{answer.display}</span>
        )}
      </dd>
    </div>
  )
}
