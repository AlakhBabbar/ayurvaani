import type { NextFunction, Request, Response } from 'express'
import type { ActorRole } from '../types'
import type { Actor } from '../types/express'
import { forbidden, unauthorized } from '../utils/errors'
import { readToken } from '../utils/tokens'

/**
 * Reads who is calling from the `Authorization: Bearer <token>` header.
 * A missing, forged or expired token leaves the caller unknown (`req.actor = null`).
 */
export function attachActor(req: Request, _res: Response, next: NextFunction) {
  const match = /^Bearer\s+(\S+)$/i.exec(req.header('authorization') ?? '')
  req.actor = match ? readToken(match[1]) : null
  next()
}

/** Blocks the request unless the caller is signed in (401) with one of the given roles (403). */
export function requireRole(...roles: ActorRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.actor) throw unauthorized()
    if (!roles.includes(req.actor.role)) throw forbidden('You are not allowed to do this.')
    next()
  }
}

/** The caller, for handlers that sit behind requireRole. */
export function getActor(req: Request): Actor {
  if (!req.actor) throw unauthorized()
  return req.actor
}
