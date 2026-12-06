import { rateLimit } from 'express-rate-limit'
import type { ApiErrorBody } from '../types'

const body: ApiErrorBody = {
  error: { code: 'rate_limited', message: 'Too many requests. Please wait a moment and try again.' },
}

/**
 * Allows `max` requests per caller address in each window. Put it on every route that costs
 * money (speech, translation, the AI) or guesses at passwords.
 */
// Kept simple: counts live in this process; use a shared store if the API ever runs on several servers.
export function limit(max: number, windowMinutes = 1) {
  return rateLimit({
    windowMs: windowMinutes * 60_000,
    limit: max,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json(body)
    },
  })
}
