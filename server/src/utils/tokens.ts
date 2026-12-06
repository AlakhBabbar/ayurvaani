import jwt, { type SignOptions } from 'jsonwebtoken'
import { env } from '../config/env'
import type { ActorRole } from '../types'
import type { Actor } from '../types/express'

/** How long a sign-in lasts: a doctor's working week, a patient's single kiosk visit. */
const LIFETIME: Record<ActorRole, SignOptions['expiresIn']> = { doctor: '7d', patient: '12h' }

const ROLES: readonly ActorRole[] = ['patient', 'doctor']

function secret(): string {
  const value = env.auth.jwtSecret
  if (!value) throw new Error('JWT_SECRET is not set')
  return value
}

/** Signs a token for the caller: `sub` is their id, `role` their role. */
export function signToken(actor: Actor): string {
  return jwt.sign({ role: actor.role }, secret(), {
    algorithm: 'HS256',
    subject: actor.id,
    expiresIn: LIFETIME[actor.role],
  })
}

/** The caller a token belongs to, or null when it is missing, forged, malformed or expired. */
export function readToken(token: string): Actor | null {
  try {
    const payload = jwt.verify(token, secret(), { algorithms: ['HS256'] })
    if (typeof payload === 'string') return null
    const role = ROLES.find((known) => known === payload.role)
    return role && typeof payload.sub === 'string' && payload.sub ? { role, id: payload.sub } : null
  } catch {
    return null
  }
}
