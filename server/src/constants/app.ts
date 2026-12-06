import type { QueueStatus } from '../types'

export const DEFAULT_PAGE_SIZE = 10
export const MAX_PAGE_SIZE = 50
export const QUEUE_STATUSES: readonly QueueStatus[] = ['waiting', 'in_consultation', 'completed']

export const NAME_MAX_LENGTH = 80
export const TEXT_ANSWER_MAX_LENGTH = 600
export const DOCTOR_NOTES_MAX_LENGTH = 4000

/** The AI may add at most this many follow-up questions to one visit. */
export const MAX_FOLLOW_UPS = 3

/** Screen groups the web app may ask to have translated. "intake" is the server's own question text. */
export const CLIENT_TRANSLATION_NAMESPACES: readonly string[] = [
  'common',
  'entry',
  'intakeUi',
  'finish',
  'chat',
]
export const INTAKE_TRANSLATION_NAMESPACE = 'intake'
export const MAX_TRANSLATION_ENTRIES = 300
export const MAX_TRANSLATION_TEXT_LENGTH = 500
