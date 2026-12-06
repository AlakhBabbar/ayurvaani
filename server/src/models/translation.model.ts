import type { Timestamp } from 'firebase-admin/firestore'
import type { LanguageCode } from '../types'

export interface TranslationEntry {
  /** The text in this bundle's language. */
  text: string
  /** Hash of the English text this was made from. A mismatch means it must be redone. */
  sourceHash: string
  /** auto: machine translated. manual: corrected by a person, never overwritten. */
  origin: 'auto' | 'manual'
}

/**
 * translationBundles/{lang}_{namespace} - all text for one screen group in one language.
 * English is never stored; it lives in the code.
 */
export interface TranslationBundleDoc {
  lang: LanguageCode
  namespace: string
  /** key -> translated entry. Keys match the English source file. */
  entries: Record<string, TranslationEntry>
  updatedAt: Timestamp
}
