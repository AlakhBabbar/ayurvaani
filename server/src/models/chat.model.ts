import type { Timestamp } from 'firebase-admin/firestore'
import type { ChatRole, LanguageCode } from '../types'

export interface ChatMessageDoc {
  id: string
  role: ChatRole
  /** As the patient reads it. */
  text: string
  /** The same message in English. */
  english: string
  language: LanguageCode
  at: Timestamp
}

/**
 * chats/{visitId} - the talk-or-type conversation of one visit, with the assistant's working
 * memory. Every message is kept; only the ones from `historyStart` on are sent to the model,
 * the older ones live on in `summary`.
 */
export interface ChatDoc {
  messages: ChatMessageDoc[]
  /** Language the assistant replies in. */
  language: LanguageCode
  /** Short English summary of the messages before `historyStart`. */
  summary: string
  /** Key facts the fixed questions do not cover, oldest first. */
  notes: string[]
  /** Index of the first message not yet folded into the summary. */
  historyStart: number
  /** questionId -> how many replies asked it. */
  askCounts: Record<string, number>
  createdAt: Timestamp
  updatedAt: Timestamp
}
