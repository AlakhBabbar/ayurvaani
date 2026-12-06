import { use } from 'react'
import { SessionContext, type SessionContextValue } from '@/contexts/SessionContext'

/** The patient and doctor using this device, with setters. Needs SessionProvider. */
export function useSession(): SessionContextValue {
  const session = use(SessionContext)
  if (!session) throw new Error('useSession must be used inside SessionProvider')
  return session
}
