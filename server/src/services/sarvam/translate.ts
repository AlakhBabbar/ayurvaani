import { fromSarvamTag, sarvamTag } from '../../constants/languages'
import type { LanguageCode } from '../../types'
import { describeSarvamError, isSarvamConfigured, sarvam } from './client'

/**
 * The one translation model that can detect the language itself (source "auto"). It takes up to
 * 1000 characters; patient messages are at most 600 and replies about 500.
 */
const CONVERSATION_MODEL = 'mayura:v1'

/** A letter from any script but the Latin one, e.g. Devanagari or Tamil. */
const NON_LATIN_LETTER = /(?!\p{Script=Latin})\p{L}/u

/** True when the text holds at least one letter outside the Latin script. */
export function hasNonLatinLetters(text: string): boolean {
  return NON_LATIN_LETTER.test(text)
}

export interface ToEnglishResult {
  english: string
  /** The language the text was in, when it is one the app supports; otherwise null. */
  language: LanguageCode | null
}

function warn(what: string, reason: string): void {
  console.warn(`Sarvam ${what} skipped (${reason}); the text was kept as it is.`)
}

/** Puts what a patient wrote or said into English. `source` is the language if known, or 'auto'. */
export async function toEnglish(
  text: string,
  source: LanguageCode | 'auto',
): Promise<ToEnglishResult> {
  // Plain English or romanised Indian text costs nothing: the conversation model reads it as is.
  if (!hasNonLatinLetters(text)) return { english: text, language: source === 'auto' ? null : source }
  if (!isSarvamConfigured()) {
    warn('translation to English', 'not configured')
    return { english: text, language: null }
  }
  // Text in an Indian script on an English screen: let the service work out which language.
  const detect = source === 'auto' || source === 'en'
  try {
    const response = await sarvam().text.translate({
      input: text,
      source_language_code: detect ? 'auto' : sarvamTag(source),
      target_language_code: 'en-IN',
      model: CONVERSATION_MODEL,
    })
    return {
      english: response.translated_text.trim() || text,
      language: fromSarvamTag(response.source_language_code) ?? (detect ? null : source),
    }
  } catch (error) {
    warn('translation to English', describeSarvamError(error))
    return { english: text, language: null }
  }
}

/** Puts English into `language`. English is returned as it is. */
export async function fromEnglish(text: string, language: LanguageCode): Promise<string> {
  if (language === 'en' || !text.trim()) return text
  if (!isSarvamConfigured()) {
    warn(`translation to ${language}`, 'not configured')
    return text
  }
  try {
    const response = await sarvam().text.translate({
      input: text,
      source_language_code: 'en-IN',
      target_language_code: sarvamTag(language),
      model: CONVERSATION_MODEL,
    })
    return response.translated_text.trim() || text
  } catch (error) {
    warn(`translation to ${language}`, describeSarvamError(error))
    return text
  }
}
