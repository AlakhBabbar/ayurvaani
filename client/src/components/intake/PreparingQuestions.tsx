import { ThinkingArt } from '@/components/illustrations/ThinkingArt'
import { Screen } from '@/components/ui/Screen'
import { useReadAloud } from '@/hooks/useReadAloud'
import { useT } from '@/hooks/useT'

/** Calm full-screen wait while follow-up questions are written for this visit. */
export function PreparingQuestions() {
  const { t } = useT('intakeUi')
  const title = t('preparing.title')
  useReadAloud(title)
  return (
    <Screen className="items-center justify-center gap-6 text-center">
      <ThinkingArt className="motion-rise w-48" />
      <h1 role="status" className="motion-rise max-w-sm text-2xl font-semibold text-ink md:text-3xl">
        {title}
      </h1>
    </Screen>
  )
}
