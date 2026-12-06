import { useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'
import { queryKeys } from '@/hooks/queries/queryKeys'
import { useT } from '@/hooks/useT'
import { isApiError, isNetworkError } from '@/services/api'

/**
 * Turns a failed change to the visit into a short message. When someone else changed the visit
 * first (409), the visit is fetched again so the page shows what is true now.
 */
export function useVisitErrorHandler(visitId: string): (error: unknown) => string {
  const { t } = useT('doctorVisit')
  const { t: tc } = useT('common')
  const queryClient = useQueryClient()

  return useCallback(
    (error: unknown) => {
      if (isApiError(error, 409)) {
        void queryClient.invalidateQueries({ queryKey: queryKeys.visits.detail(visitId) })
        return t('error.changed')
      }
      if (isApiError(error, 403)) return t('error.forbidden')
      if (isNetworkError(error)) return tc('error.offline')
      return tc('error.generic')
    },
    [queryClient, visitId, t, tc],
  )
}
