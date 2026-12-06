import { createHash } from 'node:crypto'
import type { TranslationEntry } from '../../models/translation.model'

/** Short fingerprint of an English text, stored next to its translation. */
export function hashSource(text: string): string {
  return createHash('sha256').update(text).digest('hex').slice(0, 16)
}

export interface ReusePlan {
  /** key -> stored translation that still matches its English text. */
  reused: Record<string, string>
  /** Keys that need a fresh translation. */
  missing: string[]
}

/** Splits requested keys into ones the stored bundle already covers and ones to translate. */
export function planReuse(
  entries: Readonly<Record<string, string>>,
  stored: Readonly<Record<string, TranslationEntry>>,
): ReusePlan {
  const reused: Record<string, string> = {}
  const missing: string[] = []
  for (const [key, english] of Object.entries(entries)) {
    const entry = Object.hasOwn(stored, key) ? stored[key] : undefined
    if (entry && entry.sourceHash === hashSource(english)) reused[key] = entry.text
    else missing.push(key)
  }
  return { reused, missing }
}
