import { useState } from 'react'
import { useUpdateVisit } from '@/hooks/mutations/useUpdateVisit'
import type { Visit } from '@/types'
import { useVisitBackToQueue } from './useVisitBackToQueue'
import { useVisitErrorHandler } from './useVisitErrorHandler'
import type { VisitNotesDraft } from './useVisitNotes'

export type VisitAction = 'start' | 'complete' | 'return'

export interface VisitActionsState {
  /** The action whose request is running, if any. All actions are disabled meanwhile. */
  running: VisitAction | null
  error: string | null
  run: (action: VisitAction) => void
}

/**
 * Starts, completes or hands back the visit. Unsaved notes go with the change, so finishing a
 * visit never loses what the doctor wrote. After finishing or handing back, returns to the queue.
 */
export function useVisitActions(visit: Visit, notes: Pick<VisitNotesDraft, 'draft' | 'dirty'>): VisitActionsState {
  const update = useUpdateVisit(visit.id)
  const handleError = useVisitErrorHandler(visit.id)
  const backToQueue = useVisitBackToQueue()
  const [running, setRunning] = useState<VisitAction | null>(null)
  const [error, setError] = useState<string | null>(null)
  const unsavedNotes = notes.dirty ? { doctorNotes: notes.draft } : {}

  async function perform(action: VisitAction) {
    if (action === 'start') {
      await update.mutateAsync({ status: 'in_consultation' })
      return
    }
    if (action === 'complete') {
      await update.mutateAsync({ status: 'completed', ...unsavedNotes })
    } else {
      // Notes cannot be written once the visit is back in the queue, so they are saved first.
      if (notes.dirty) await update.mutateAsync(unsavedNotes)
      await update.mutateAsync({ status: 'waiting' })
    }
    backToQueue()
  }

  function run(action: VisitAction) {
    setRunning(action)
    setError(null)
    void perform(action)
      .catch((failure: unknown) => setError(handleError(failure)))
      .finally(() => setRunning(null))
  }

  return { running, error, run }
}
