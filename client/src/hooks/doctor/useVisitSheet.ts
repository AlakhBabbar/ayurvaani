import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { queryKeys } from '@/hooks/queries/queryKeys'
import { useVisitDetail } from '@/hooks/queries/useVisitDetail'
import type { VisitDetail } from '@/types'

const SUMMARY_POLL_MS = 3000
const SUMMARY_POLL_LIMIT_MS = 60_000

/**
 * The visit as the doctor sees it. While the case summary is still being written, the visit is
 * fetched again every few seconds, for about a minute at most.
 */
export function useVisitSheet(visitId: string) {
  const queryClient = useQueryClient()
  const [pollTimedOut, setPollTimedOut] = useState(false)
  // The cached copy decides whether to poll; the query below re-renders this hook whenever it changes.
  const cached = queryClient.getQueryData<VisitDetail>(queryKeys.visits.detail(visitId))
  const summaryPending = cached?.visit.summary.status === 'pending'

  const query = useVisitDetail(visitId, 'doctor', {
    refetchInterval: summaryPending && !pollTimedOut ? SUMMARY_POLL_MS : false,
  })

  useEffect(() => {
    if (!summaryPending) return
    const timer = window.setTimeout(() => setPollTimedOut(true), SUMMARY_POLL_LIMIT_MS)
    return () => window.clearTimeout(timer)
  }, [summaryPending])

  return { query, summaryTimedOut: summaryPending && pollTimedOut }
}
