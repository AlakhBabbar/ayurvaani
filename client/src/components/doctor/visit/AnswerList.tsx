import { cx } from '@/components/ui/cx'
import { useT } from '@/hooks/useT'
import type { Answer } from '@/types'
import { SECTION_ORDER } from '@/utils/intakeSteps'
import { AnswerRow } from './AnswerRow'

export interface AnswerListProps {
  answers: Answer[]
  className?: string
}

/** Every answer the patient gave, grouped by section in interview order. */
export function AnswerList({ answers, className }: AnswerListProps) {
  const { t } = useT('doctorVisit')
  const groups = SECTION_ORDER.map((section) => ({
    section,
    answers: answers.filter((answer) => answer.section === section).sort((a, b) => a.order - b.order),
  })).filter((group) => group.answers.length > 0)

  return (
    <section className={cx('flex flex-col gap-6 border-t border-line pt-8', className)}>
      <h2 className="text-lg font-semibold text-ink">{t('answers.heading')}</h2>
      {groups.length === 0 && <p className="text-base text-ink-soft">{t('answers.empty')}</p>}
      {groups.map((group) => (
        <div key={group.section} className="flex flex-col gap-1">
          <h3 className="text-base font-semibold text-ink">{t(`section.${group.section}`)}</h3>
          <dl className="flex flex-col divide-y divide-line">
            {group.answers.map((answer) => (
              <AnswerRow key={answer.questionId} answer={answer} />
            ))}
          </dl>
        </div>
      ))}
    </section>
  )
}
