import type { Transaction } from 'firebase-admin/firestore'
import { dailyCountersCol } from '../models/collections'
import { now } from '../utils/time'

/**
 * Hands out the next token number for the day inside the caller's transaction.
 * It reads then writes, so the caller must do all its own reads before calling it.
 */
export async function takeNextToken(tx: Transaction, day: string): Promise<number> {
  const ref = dailyCountersCol().doc(day)
  const current = (await tx.get(ref)).data()
  const next = (current?.lastToken ?? 0) + 1
  tx.set(ref, { date: day, lastToken: next, updatedAt: now() })
  return next
}
