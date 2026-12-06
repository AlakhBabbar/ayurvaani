import { createContext } from 'react'
import type { SessionPerson } from '@/types/session'

/** What useSession returns. */
export interface SessionContextValue {
  patient: SessionPerson | null
  doctor: SessionPerson | null
  setPatient(person: SessionPerson): void
  setDoctor(person: SessionPerson): void
  clearPatient(): void
  clearDoctor(): void
}

/** Holds the patient and doctor using this device. Provided by SessionProvider. */
export const SessionContext = createContext<SessionContextValue | null>(null)
