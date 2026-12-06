import { SarvamAIError } from 'sarvamai'
import { sarvamTag } from '../../constants/languages'
import type { LanguageCode } from '../../types'
import { describeSarvamError, isSarvamConfigured, sarvam } from '../sarvam/client'
import { BATCH_SEPARATOR, planBatches, splitBatch } from './batches'
import { protectPlaceholders, restorePlaceholders } from './placeholders'

/** Formal translation for fixed screen text; takes up to 2000 characters per request. */
const SCREEN_TEXT_MODEL = 'sarvam-translate:v1'

/** A 400 or 422 is about this one text; anything else (busy, down, bad key) is about the service. */
function isServiceProblem(error: unknown): boolean {
  return !(error instanceof SarvamAIError && (error.statusCode === 400 || error.statusCode === 422))
}

/**
 * Machine translates English texts into `lang` through Sarvam.
 * Returns one result per input, in order: the translation, or null when that text failed.
 * Never throws. Only fixed app text may be sent here, never anything a person typed.
 */
export async function translateTexts(
  lang: LanguageCode,
  texts: readonly string[],
): Promise<(string | null)[]> {
  if (!isSarvamConfigured()) {
    console.warn(`Translation to ${lang} skipped: Sarvam is not configured.`)
    return texts.map(() => null)
  }
  const prepared = texts.map(protectPlaceholders)
  const raw: (string | null)[] = texts.map(() => null)
  let stopped = false

  const send = async (input: string): Promise<string | null> => {
    if (stopped) return null
    try {
      const response = await sarvam().text.translate({
        input,
        source_language_code: 'en-IN',
        target_language_code: sarvamTag(lang),
        model: SCREEN_TEXT_MODEL,
      })
      return response.translated_text
    } catch (error) {
      // Stop the run rather than send every remaining text into a service that is not answering.
      if (isServiceProblem(error)) stopped = true
      console.warn(`Translation to ${lang} failed (${describeSarvamError(error)}).`)
      return null
    }
  }

  for (const batch of planBatches(prepared.map((item) => item.text))) {
    if (batch.length > 1) {
      const joined = await send(batch.map((index) => prepared[index].text).join(BATCH_SEPARATOR))
      const parts = joined === null ? null : splitBatch(joined, batch.length)
      if (parts) {
        batch.forEach((index, position) => (raw[index] = parts[position]))
        continue
      }
    }
    for (const index of batch) raw[index] = await send(prepared[index].text)
  }

  return raw.map((text, index) => {
    const trimmed = text?.trim()
    if (!trimmed) return null
    return restorePlaceholders(trimmed, prepared[index].names)
  })
}
