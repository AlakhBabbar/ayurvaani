import { useCallback } from 'react'
import { useNavigate } from 'react-router'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { paths } from '@/routes/paths'

/** True when this tab has an earlier page of the app to go back to. */
function hasAppHistory(): boolean {
  const state: unknown = window.history.state
  return (
    typeof state === 'object' &&
    state !== null &&
    'idx' in state &&
    typeof state.idx === 'number' &&
    state.idx > 0
  )
}

/**
 * Returns to the queue. Goes back in history when possible, so the queue keeps the tab and page
 * the doctor was on; otherwise (a visit opened in a new tab) opens the queue.
 * Ceiling: assumes the page before this one is the queue, which is the only way into a visit.
 */
export function useVisitBackToQueue(): () => void {
  const navigate = useNavigate()
  const appNavigate = useAppNavigate()

  return useCallback(() => {
    if (hasAppHistory()) {
      document.documentElement.dataset.nav = 'back'
      void navigate(-1)
    } else {
      appNavigate(paths.doctorQueue(), { direction: 'back', replace: true })
    }
  }, [navigate, appNavigate])
}
