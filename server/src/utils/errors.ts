import type { ApiErrorCode } from '../types'

const STATUS_BY_CODE: Record<ApiErrorCode, number> = {
  validation_error: 400,
  unauthorized: 401,
  forbidden: 403,
  not_found: 404,
  conflict: 409,
  rate_limited: 429,
  unavailable: 503,
  internal_error: 500,
}

/** An error that is safe to show to the caller. Anything else becomes a generic 500. */
export class AppError extends Error {
  readonly code: ApiErrorCode
  readonly status: number
  readonly fields?: Record<string, string>

  constructor(code: ApiErrorCode, message: string, fields?: Record<string, string>) {
    super(message)
    this.name = 'AppError'
    this.code = code
    this.status = STATUS_BY_CODE[code]
    this.fields = fields
  }
}

export const notFound = (what: string) => new AppError('not_found', `${what} was not found.`)
/** The caller is not signed in, or their sign-in has run out. */
export const unauthorized = (message = 'Please sign in again.') => new AppError('unauthorized', message)
export const forbidden = (message: string) => new AppError('forbidden', message)
export const conflict = (message: string) => new AppError('conflict', message)
export const rateLimited = (message: string) => new AppError('rate_limited', message)
export const unavailable = (message: string) => new AppError('unavailable', message)
export const invalid = (message: string, fields?: Record<string, string>) =>
  new AppError('validation_error', message, fields)
