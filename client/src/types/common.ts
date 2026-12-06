/** ISO 8601 timestamp, e.g. "2026-12-05T09:30:00.000Z". Every date crossing the API is one of these. */
export type ISODateString = string

/**
 * The languages the app ships with: exactly the ones the speech service can both speak and
 * understand. The code doubles as the first half of the speech service's tag ("od" -> "od-IN"),
 * which is why Odia is "od" here and not "or". Add one here and in constants/languages.ts.
 */
export type LanguageCode = 'en' | 'hi' | 'bn' | 'mr' | 'te' | 'ta' | 'gu' | 'kn' | 'ml' | 'pa' | 'od'

export type TextDirection = 'ltr' | 'rtl'

export interface Paginated<T> {
  items: T[]
  /** 1-based page number. */
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export type ApiErrorCode =
  | 'validation_error'
  | 'unauthorized'
  | 'not_found'
  | 'forbidden'
  | 'conflict'
  | 'rate_limited'
  | 'unavailable'
  | 'internal_error'

/** Shape of every non-2xx JSON response. */
export interface ApiErrorBody {
  error: {
    code: ApiErrorCode
    message: string
    /** Field-level problems for validation errors: path -> message. */
    fields?: Record<string, string>
  }
}

export type ActorRole = 'patient' | 'doctor'
