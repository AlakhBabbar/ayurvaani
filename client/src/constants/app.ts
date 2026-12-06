import type { QueueStatus } from '@/types'

export const APP_NAME = 'Ayurvaani'

export const QUEUE_PAGE_SIZE = 10
export const QUEUE_STATUSES: readonly QueueStatus[] = ['waiting', 'in_consultation', 'completed']

/** Limits the API enforces; the forms use them so people are stopped before they submit. */
export const NAME_MAX_LENGTH = 80
export const TEXT_ANSWER_MAX_LENGTH = 600
export const DOCTOR_NOTES_MAX_LENGTH = 4000
export const CHAT_MESSAGE_MAX_LENGTH = 600
/** Text read aloud in one request. Longer text is cut at a sentence end. */
export const SPEECH_TEXT_MAX_LENGTH = 500
