import { translationBundlesCol } from '../models/collections'
import type { TranslationEntry } from '../models/translation.model'
import type { LanguageCode } from '../types'
import { now } from '../utils/time'

const bundleRef = (lang: LanguageCode, namespace: string) =>
  translationBundlesCol().doc(`${lang}_${namespace}`)

/** Stored entries of one bundle, keyed by text key. Empty when nothing is stored yet. */
export async function getBundleEntries(
  lang: LanguageCode,
  namespace: string,
): Promise<Record<string, TranslationEntry>> {
  const snapshot = await bundleRef(lang, namespace).get()
  return snapshot.data()?.entries ?? {}
}

/**
 * Adds or replaces machine translations in a bundle and bumps updatedAt. Keys not given are
 * kept. Runs in a transaction so a manual correction saved meanwhile for the same English text
 * is not overwritten.
 */
export async function saveAutoEntries(
  lang: LanguageCode,
  namespace: string,
  entries: Readonly<Record<string, TranslationEntry>>,
): Promise<void> {
  const ref = bundleRef(lang, namespace)
  await translationBundlesCol().firestore.runTransaction(async (transaction) => {
    const current = (await transaction.get(ref)).data()?.entries ?? {}
    const toWrite: Record<string, TranslationEntry> = {}
    for (const [key, entry] of Object.entries(entries)) {
      const existing = Object.hasOwn(current, key) ? current[key] : undefined
      const keepManual = existing?.origin === 'manual' && existing.sourceHash === entry.sourceHash
      if (!keepManual) toWrite[key] = entry
    }
    if (Object.keys(toWrite).length === 0) return
    // A nested object (not "entries.<key>" paths) because keys contain dots.
    transaction.set(ref, { lang, namespace, entries: toWrite, updatedAt: now() }, { merge: true })
  })
}
