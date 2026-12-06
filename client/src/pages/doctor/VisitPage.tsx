import { useParams } from 'react-router'
import { NotFoundArt } from '@/components/illustrations/NotFoundArt'
import { VisitCaseSheet } from '@/components/doctor/visit/VisitCaseSheet'
import { VisitSkeleton } from '@/components/doctor/visit/VisitSkeleton'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { useVisitBackToQueue } from '@/hooks/doctor/useVisitBackToQueue'
import { useVisitSheet } from '@/hooks/doctor/useVisitSheet'
import { useT } from '@/hooks/useT'
import { isApiError, isNetworkError } from '@/services/api'

/** The doctor's case sheet for one visit: read it, start the consultation, write notes, finish. */
export default function VisitPage() {
  const { visitId = '' } = useParams()
  const { t } = useT('doctorVisit')
  const { t: tc } = useT('common')
  const { query, summaryTimedOut } = useVisitSheet(visitId)
  const backToQueue = useVisitBackToQueue()

  // A failed background refresh keeps the sheet that is already on screen.
  if (query.isError && !query.data) {
    if (isApiError(query.error, 404)) {
      return (
        <EmptyState
          art={<NotFoundArt className="w-40" />}
          title={t('notFound.title')}
          message={t('notFound.message')}
          action={
            <Button variant="secondary" onClick={backToQueue}>
              {t('notFound.action')}
            </Button>
          }
        />
      )
    }
    return (
      <ErrorState
        title={t('error.loadTitle')}
        message={isNetworkError(query.error) ? tc('error.offline') : tc('error.generic')}
        actionLabel={tc('action.retry')}
        onAction={() => void query.refetch()}
      />
    )
  }

  if (!query.data) return <VisitSkeleton />

  return <VisitCaseSheet key={visitId} detail={query.data} summaryTimedOut={summaryTimedOut} />
}
