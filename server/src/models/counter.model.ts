import type { Timestamp } from 'firebase-admin/firestore'

/** dailyCounters/{YYYY-MM-DD} - tokens restart from 1 every hospital day. */
export interface DailyCounterDoc {
  /** Same as the document id. */
  date: string
  /** The highest token number handed out so far today. */
  lastToken: number
  updatedAt: Timestamp
}
