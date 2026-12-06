import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { SessionContext, type SessionContextValue } from '@/contexts/SessionContext'
import { setUnauthorizedHandler } from '@/services/api'
import type { SessionPerson } from '@/types/session'
import { readStorage, removeStorage, writeStorage } from '@/utils/storage'

const PATIENT_KEY = 'ayurvaani.session.patient'
const DOCTOR_KEY = 'ayurvaani.session.doctor'

/** A stored session from before sign-in had no token; it counts as no session. */
function isSessionPerson(value: unknown): value is SessionPerson {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    value.id !== '' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'token' in value &&
    typeof value.token === 'string' &&
    value.token !== ''
  )
}

function usePersistedPerson(key: string) {
  const [person, setPersonState] = useState(() => readStorage(key, isSessionPerson))
  const setPerson = useCallback(
    (next: SessionPerson) => {
      const value = { id: next.id, name: next.name, token: next.token }
      writeStorage(key, value)
      setPersonState(value)
    },
    [key],
  )
  const clearPerson = useCallback(() => {
    removeStorage(key)
    setPersonState(null)
  }, [key])
  return [person, setPerson, clearPerson] as const
}

/**
 * Keeps the current patient and doctor in localStorage so a refresh keeps them signed in.
 * A 401 from any signed-in call clears that role's session.
 */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [patient, setPatient, clearPatient] = usePersistedPerson(PATIENT_KEY)
  const [doctor, setDoctor, clearDoctor] = usePersistedPerson(DOCTOR_KEY)

  useEffect(() => {
    setUnauthorizedHandler((role) => (role === 'doctor' ? clearDoctor() : clearPatient()))
  }, [clearDoctor, clearPatient])

  const value = useMemo<SessionContextValue>(
    () => ({ patient, doctor, setPatient, setDoctor, clearPatient, clearDoctor }),
    [patient, doctor, setPatient, setDoctor, clearPatient, clearDoctor],
  )

  return <SessionContext value={value}>{children}</SessionContext>
}
