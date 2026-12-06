import { SOURCE_LANGUAGE } from '../../constants/languages'
import type { TranslationEntry } from '../../models/translation.model'
import { getBundleEntries, saveAutoEntries } from '../../repositories/translations.repo'
import type { LanguageCode } from '../../types'
import { translateTexts } from './sarvamTexts'
import { hashSource, planReuse } from './reuse'

/**
 * Ceiling on keys kept in one bundle, so callers inventing keys cannot grow a document towards
 * Firestore's 1 MiB limit. Past it, new keys are still translated but not stored.
 */
const MAX_STORED_KEYS = 1500

export interface Translated {
  /** key -> text in the language asked for. A key that could not be translated holds English. */
  entries: Record<string, string>
  /** False when at least one key fell back to English, so the result should not be kept for long. */
  complete: boolean
}

/** Identical requests running at the same time share one translation run. */
const inFlight = new Map<string, Promise<Translated>>()

/**
 * The stored bundles only save repeat work, so a database that cannot be reached must not stop
 * text from being served: say so in one line and carry on without the store.
 */
function warnStore(action: string, error: unknown): void {
  const reason = error instanceof Error ? error.message : String(error)
  console.warn(`Translation store ${action} failed (${reason.trim() || 'no details'}).`)
}

async function translateAndStore(
  lang: LanguageCode,
  namespace: string,
  entries: Readonly<Record<string, string>>,
): Promise<Translated> {
  let stored: Record<string, TranslationEntry> = {}
  let storeUp = true
  try {
    stored = await getBundleEntries(lang, namespace)
  } catch (error) {
    storeUp = false
    warnStore('read', error)
  }
  const { reused, missing } = planReuse(entries, stored)
  const fresh: Record<string, string> = {}

  if (missing.length > 0) {
    const results = await translateTexts(lang, missing.map((key) => entries[key]))
    let room = MAX_STORED_KEYS - Object.keys(stored).length
    const toStore: Record<string, TranslationEntry> = {}
    missing.forEach((key, index) => {
      const text = results[index]
      if (text === null) return
      fresh[key] = text
      const isNewKey = !Object.hasOwn(stored, key)
      if (isNewKey && room <= 0) return
      if (isNewKey) room -= 1
      toStore[key] = { text, sourceHash: hashSource(entries[key]), origin: 'auto' }
    })
    if (storeUp && Object.keys(toStore).length > 0) {
      await saveAutoEntries(lang, namespace, toStore).catch((error: unknown) =>
        warnStore('write', error),
      )
    }
  }

  const result: Record<string, string> = {}
  let complete = true
  for (const [key, english] of Object.entries(entries)) {
    if (Object.hasOwn(reused, key)) result[key] = reused[key]
    else if (Object.hasOwn(fresh, key)) result[key] = fresh[key]
    else {
      result[key] = english
      complete = false
    }
  }
  return { entries: result, complete }
}

/**
 * Puts a group of English text into another language.
 *
 * Translations are kept in the database under `{lang}_{namespace}`, so each piece of text is
 * machine translated once and then served from there. Always returns every key: a key that
 * could not be translated comes back in English. English is returned as it was given.
 */
export async function translateEntries(
  lang: LanguageCode,
  namespace: string,
  entries: Readonly<Record<string, string>>,
): Promise<Translated> {
  if (lang === SOURCE_LANGUAGE) return { entries: { ...entries }, complete: true }

  const runKey = `${lang}_${namespace}_${hashSource(JSON.stringify(entries))}`
  const running = inFlight.get(runKey)
  if (running) return running

  const run = translateAndStore(lang, namespace, entries).finally(() => inFlight.delete(runKey))
  inFlight.set(runKey, run)
  return run
}
