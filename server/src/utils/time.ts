import { Timestamp } from 'firebase-admin/firestore'
import type { ISODateString } from '../types'

export const now = () => Timestamp.now()

export function toIso(value: Timestamp): ISODateString
export function toIso(value: Timestamp | null): ISODateString | null
export function toIso(value: Timestamp | null): ISODateString | null {
  return value ? value.toDate().toISOString() : null
}

/** Calendar day in India (the hospital's day), e.g. "2026-12-05". Tokens restart each day. */
export function hospitalDay(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(date)
}
