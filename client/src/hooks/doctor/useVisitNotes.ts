import { useEffect, useState } from 'react'
import { useUpdateVisit } from '@/hooks/mutations/useUpdateVisit'
import type { Visit } from '@/types'
import { useVisitErrorHandler } from './useVisitErrorHandler'

export interface VisitNotesDraft {
  draft: string
  /** True when the draft differs from the notes saved on the visit. */
  dirty: boolean
  /** True right after a save, until the text changes again. */
  justSaved: boolean
  saving: boolean
  error: string | null
  change: (text: string) => void
  save: () => void
}

/**
 * The doctor's notes being written. The draft starts from the saved notes once, so a refetch
 * never overwrites what the doctor is typing. Leaving the page with unsaved notes asks first.
 */
export function useVisitNotes(visit: Visit): VisitNotesDraft {
  const [draft, setDraft] = useState(visit.doctorNotes)
  const [justSaved, setJustSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const update = useUpdateVisit(visit.id)
  const handleError = useVisitErrorHandler(visit.id)
  const dirty = draft !== visit.doctorNotes

  useEffect(() => {
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  function change(text: string) {
    setDraft(text)
    setJustSaved(false)
    setError(null)
  }

  function save() {
    setError(null)
    update.mutate(
      { doctorNotes: draft },
      {
        onSuccess: () => setJustSaved(true),
        onError: (failure) => setError(handleError(failure)),
      },
    )
  }

  return { draft, dirty, justSaved, saving: update.isPending, error, change, save }
}
