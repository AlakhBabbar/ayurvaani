import type { QueueStatus } from '@/types'

/**
 * Every address in the app. Build links from here, never by hand.
 * Patient screens start at "/". The doctor's side lives under "/doctor" and is reached by
 * typing the address: nothing on the patient screens links to it.
 */
export const paths = {
  welcome: '/',
  language: '/language',
  console: '/console',
  name: '/start',
  consent: '/consent',
  mode: (visitId: string) => `/visit/${encodeURIComponent(visitId)}/mode`,
  talk: (visitId: string) => `/visit/${encodeURIComponent(visitId)}/talk`,
  intake: (visitId: string, options?: IntakeLinkOptions) =>
    `/visit/${encodeURIComponent(visitId)}/questions${toIntakeSearch(options)}`,
  review: (visitId: string) => `/visit/${encodeURIComponent(visitId)}/review`,
  done: (visitId: string) => `/visit/${encodeURIComponent(visitId)}/done`,

  doctorEntry: '/doctor',
  doctorSignUp: '/doctor/signup',
  doctorQueue: (query?: QueueQuery) => `/doctor/queue${toSearch(query)}`,
  doctorVisit: (visitId: string) => `/doctor/visits/${encodeURIComponent(visitId)}`,
} as const

/** State of the queue screen. It all lives in the address, so a refresh or a shared link keeps it. */
export interface QueueQuery {
  status?: QueueStatus
  page?: number
  mine?: boolean
}

/** Name of the search parameter that holds the question being shown on the intake screen. */
export const INTAKE_QUESTION_PARAM = 'q'
/** Present (as "review") when a question was opened from the review screen to change one answer. */
export const INTAKE_RETURN_PARAM = 'return'
export const INTAKE_RETURN_REVIEW = 'review'

export interface IntakeLinkOptions {
  /** Id of the question to open. Without it the screen opens the first unanswered question. */
  question?: string
  /** Go back to the review screen after this one answer is changed. */
  returnToReview?: boolean
}

function toIntakeSearch(options?: IntakeLinkOptions): string {
  if (!options) return ''
  const params = new URLSearchParams()
  if (options.question) params.set(INTAKE_QUESTION_PARAM, options.question)
  if (options.returnToReview) params.set(INTAKE_RETURN_PARAM, INTAKE_RETURN_REVIEW)
  const text = params.toString()
  return text ? `?${text}` : ''
}

function toSearch(query?: QueueQuery): string {
  if (!query) return ''
  const params = new URLSearchParams()
  if (query.status) params.set('status', query.status)
  if (query.page && query.page > 1) params.set('page', String(query.page))
  if (query.mine) params.set('mine', '1')
  const text = params.toString()
  return text ? `?${text}` : ''
}
