import { ErrorState } from '@/components/ui/ErrorState'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'
import { isApiError, isNetworkError } from '@/services/api'

type VisitLoadErrorProps = {
  error: unknown
  onRetry: () => void
}

/**
 * Shown when the visit could not be loaded. A visit that does not exist (or is not this
 * patient's) sends them to the start; any other failure can be tried again.
 */
export function VisitLoadError({ error, onRetry }: VisitLoadErrorProps) {
  const { t } = useT('finish')
  const { t: c } = useT('common')
  const navigate = useAppNavigate()

  if (isApiError(error, 404) || isApiError(error, 403)) {
    return (
      <ErrorState
        title={t('visit.missing.title')}
        message={t('visit.missing.message')}
        actionLabel={c('error.goHome')}
        onAction={() => navigate(paths.welcome, { replace: true, direction: 'back' })}
      />
    )
  }
  return (
    <ErrorState
      title={isNetworkError(error) ? c('error.offline') : c('error.generic')}
      actionLabel={c('action.retry')}
      onAction={onRetry}
    />
  )
}
