import { useMemo } from 'react'
import type { Actor } from '@/services/api'
import type { ActorRole } from '@/types'
import { useSession } from './useSession'

/** The API actor (with its token) for the given role from the current session, or null when nobody is signed in. */
export function useActor(role: ActorRole): Actor | null {
  const { patient, doctor } = useSession()
  const person = role === 'patient' ? patient : doctor
  const id = person?.id
  const token = person?.token
  return useMemo(() => (id && token ? { role, id, token } : null), [role, id, token])
}

/** Like useActor, but for mutation functions: throws when nobody is signed in. */
export function requireActor(actor: Actor | null): Actor {
  if (!actor) throw new Error('No session for this action')
  return actor
}
