import type { NextFunction, Request, Response } from 'express'
import { ZodError } from 'zod'
import type { ApiErrorBody } from '../types'
import { AppError } from '../utils/errors'

export function notFoundHandler(_req: Request, res: Response<ApiErrorBody>) {
  res.status(404).json({ error: { code: 'not_found', message: 'This address does not exist.' } })
}

/** The body parser rejects oversized requests with an error that carries status 413. */
function isTooLarge(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === 413
}

/**
 * Firestore answers NOT_FOUND (code 5) with no details when the project has no database yet.
 * A missing document also uses code 5, but always says which document.
 */
function isMissingDatabase(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) return false
  return 'code' in error && error.code === 5 && 'details' in error && error.details === ''
}

// Express finds error handlers by their four arguments, so `_next` has to stay.
export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response<ApiErrorBody>,
  _next: NextFunction,
) {
  if (error instanceof ZodError) {
    const fields: Record<string, string> = {}
    for (const issue of error.issues) fields[issue.path.join('.') || 'body'] = issue.message
    res.status(400).json({
      error: { code: 'validation_error', message: 'Some details are missing or wrong.', fields },
    })
    return
  }
  if (error instanceof AppError) {
    res
      .status(error.status)
      .json({ error: { code: error.code, message: error.message, fields: error.fields } })
    return
  }
  if (error instanceof SyntaxError && 'body' in error) {
    res
      .status(400)
      .json({ error: { code: 'validation_error', message: 'The request could not be read.' } })
    return
  }
  if (isTooLarge(error)) {
    res
      .status(413)
      .json({ error: { code: 'validation_error', message: 'The request is too large.' } })
    return
  }
  if (isMissingDatabase(error)) {
    const message =
      'The Firebase project has no Firestore database yet. Create one in the Firebase console.'
    console.error(message)
    res.status(503).json({ error: { code: 'unavailable', message } })
    return
  }
  console.error(error)
  res
    .status(500)
    .json({ error: { code: 'internal_error', message: 'Something went wrong on our side.' } })
}
