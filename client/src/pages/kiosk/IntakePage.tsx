import { useParams } from 'react-router'
import { NotFoundArt } from '@/components/illustrations/NotFoundArt'
import { IntakeSkeleton } from '@/components/intake/IntakeSkeleton'
import { PreparingQuestions } from '@/components/intake/PreparingQuestions'
import { QuestionStep } from '@/components/intake/QuestionStep'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Screen } from '@/components/ui/Screen'
import { useIntakeRun } from '@/hooks/intake/useIntakeRun'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'

/** The interview: one question per screen, named in the address by `?q=`. */
export default function IntakePage() {
  const { visitId = '' } = useParams()
  const run = useIntakeRun(visitId)
  const navigate = useAppNavigate()
  const common = useT('common')
  const intakeUi = useT('intakeUi')

  if (!common.ready || !intakeUi.ready) return <IntakeSkeleton />

  switch (run.status) {
    case 'loading':
      return <IntakeSkeleton />
    case 'preparing':
      return <PreparingQuestions />
    case 'missing':
      return (
        <Screen className="justify-center">
          <EmptyState
            art={<NotFoundArt className="w-40" />}
            title={common.t('error.notFound')}
            message={intakeUi.t('missing.message')}
            action={
              <Button onClick={() => navigate(paths.welcome, { replace: true })}>{common.t('error.goHome')}</Button>
            }
          />
        </Screen>
      )
    case 'failed':
      return (
        <Screen className="justify-center">
          <ErrorState
            title={common.t(run.offline ? 'error.offline' : 'error.generic')}
            actionLabel={common.t('action.retry')}
            onAction={run.retry}
          />
        </Screen>
      )
    case 'ready':
      return <QuestionStep key={run.view.step.id} view={run.view} />
  }
}
