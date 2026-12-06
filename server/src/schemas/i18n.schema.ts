import { z } from 'zod'
import {
  CLIENT_TRANSLATION_NAMESPACES,
  MAX_TRANSLATION_ENTRIES,
  MAX_TRANSLATION_TEXT_LENGTH,
} from '../constants/app'
import { LANGUAGE_CODES } from '../constants/languages'

/** Starts with a letter or digit, so names like `__proto__` and Firestore's reserved `__x__` are out. */
const ENTRY_KEY = /^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$/

export const translateBodySchema = z.object({
  lang: z.enum(LANGUAGE_CODES),
  namespace: z
    .string()
    .refine((value) => CLIENT_TRANSLATION_NAMESPACES.includes(value), 'Unknown namespace.'),
  entries: z
    .record(
      z.string().regex(ENTRY_KEY, 'Keys use letters, digits, dots, dashes and underscores.'),
      z.string().min(1).max(MAX_TRANSLATION_TEXT_LENGTH),
    )
    .refine(
      (entries) => Object.keys(entries).length <= MAX_TRANSLATION_ENTRIES,
      `At most ${MAX_TRANSLATION_ENTRIES} entries.`,
    ),
})
