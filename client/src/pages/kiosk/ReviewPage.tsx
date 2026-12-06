import type { CSSProperties } from 'react'
import { useParams } from 'react-router'
import { ReviewSection } from '@/components/finish/ReviewSection'
import { ReviewSendBar } from '@/components/finish/ReviewSendBar'
import { ReviewSkeleton } from '@/components/finish/ReviewSkeleton'
import { VisitLoadError } from '@/components/finish/VisitLoadError'
import { BottomBar } from '@/components/ui/BottomBar'
import { PageHeader } from '@/components/ui/PageHeader'
import { Screen } from '@/components/ui/Screen'
import { Skeleton } from '@/components/ui/Skeleton'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { useReview } from '@/hooks/finish/useReview'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useReadAloud } from '@/hooks/useReadAloud'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'
import { SECTION_ORDER } from '@/utils/intakeSteps'

/** "Please check your answers": every answer grouped by section, each one changeable, then send. */
export default function ReviewPage() {
  const visitId = useParams().visitId ?? ''
  const { t, ready: finishReady } = useT('finish')
  const { t: c, ready: commonReady } = useT('common')
  const ready = finishReady && commonReady
  const review = useReview(visitId)
  const navigate = useAppNavigate()
  const showList = ready && review.phase === 'ready'
  const voice = useReadAloud(showList ? `${t('review.title')} ${t('review.helper')}` : null)

  const openQuestion = (questionId: string) =>
    navigate(paths.intake(visitId, { question: questionId, returnToReview: true }))
  const groups = SECTION_ORDER.map((section) => ({
    section,
    steps: review.steps.filter((step) => step.section === section),
  })).filter((group) => group.steps.length > 0)

  const header = (
    <PageHeader
      onBack={() => navigate(paths.intake(visitId), { direction: 'back' })}
      backLabel={c('action.back')}
      title={ready ? t('review.header') : undefined}
      trailing={
        showList &&
        voice.supported && (
          <SpeakButton
            speaking={voice.speaking}
            label={c('action.listen')}
            onClick={voice.speaking ? voice.stop : voice.replay}
          />
        )
      }
    />
  )

  if (review.phase === 'error' && ready) {
    return (
      <Screen header={header}>
        <VisitLoadError error={review.loadError} onRetry={review.retry} />
      </Screen>
    )
  }

  if (!showList) {
    return (
      <Screen header={header} footer={<BottomBar primary={<Skeleton className="h-14 w-full" />} />}>
        <ReviewSkeleton />
      </Screen>
    )
  }

  return (
    <Screen
      header={header}
      footer={
        <ReviewSendBar
          sending={review.sending}
          failure={review.sendFailure}
          onSend={review.send}
          onAnswerMissing={() => review.missingQuestionId && openQuestion(review.missingQuestionId)}
        />
      }
    >
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-ink md:text-3xl">{t('review.title')}</h1>
        <p className="text-base text-ink-soft">{t('review.helper')}</p>
      </div>
      <div className="motion-stagger mt-8 flex flex-col gap-8">
        {groups.map((group, index) => {
          const style: CSSProperties & Record<'--i', number> = { '--i': index }
          return (
            <div key={group.section} style={style}>
              <ReviewSection
                section={group.section}
                steps={group.steps}
                answers={review.answers}
                onEdit={openQuestion}
              />
            </div>
          )
        })}
      </div>
    </Screen>
  )
}
