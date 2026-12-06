import { useId } from 'react'
import { SectionArt } from '@/components/illustrations/SectionArt'
import { useT } from '@/hooks/useT'
import type { AnswerMap, IntakeSection } from '@/types'
import { answerText } from '@/utils/answerText'
import type { IntakeStep } from '@/utils/intakeSteps'
import { ReviewRow } from './ReviewRow'

type ReviewSectionProps = {
  section: IntakeSection
  steps: IntakeStep[]
  answers: AnswerMap
  onEdit: (questionId: string) => void
}

/** One part of the interview: its picture and name, then its answers in a single bordered group. */
export function ReviewSection({ section, steps, answers, onEdit }: ReviewSectionProps) {
  const { t } = useT('common')
  const headingId = useId()
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <SectionArt section={section} className="size-14 shrink-0" />
        <h2 id={headingId} className="text-lg font-semibold text-ink">
          {t(`section.${section}`)}
        </h2>
      </div>
      <ul className="divide-y divide-line rounded-card border border-line bg-surface">
        {steps.map((step) => (
          <ReviewRow
            key={step.id}
            question={step.question.prompt}
            answer={answerText(step, answers[step.id])}
            onEdit={() => onEdit(step.id)}
          />
        ))}
      </ul>
    </section>
  )
}
