import type { ActorRole } from '../types'

export interface Actor {
  role: ActorRole
  id: string
}

declare global {
  namespace Express {
    interface Request {
      /** Who is calling, taken from the sign-in token. Null when it is missing, wrong or run out. */
      actor: Actor | null
    }
  }
}
