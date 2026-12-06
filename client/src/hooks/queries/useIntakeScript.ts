import { useQuery } from '@tanstack/react-query'
import { getIntakeScript } from '@/services/api'
import type { LanguageCode } from '@/types'
import { queryKeys } from './queryKeys'

/** The intake questions in `lang`. They rarely change, so they are kept for the whole session. */
export function useIntakeScript(lang: LanguageCode) {
  return useQuery({
    queryKey: queryKeys.intakeScript(lang),
    queryFn: () => getIntakeScript(lang),
    staleTime: 60 * 60_000,
    gcTime: Infinity,
  })
}
