import { useT } from '@/hooks/useT'
import { isNetworkError } from '@/services/api'

/** A short kind message for a failed request, or undefined when there is no error. */
export function useRequestErrorText(error: unknown): string | undefined {
  const { t } = useT('common')
  if (!error) return undefined
  return t(isNetworkError(error) ? 'error.offline' : 'error.generic')
}
