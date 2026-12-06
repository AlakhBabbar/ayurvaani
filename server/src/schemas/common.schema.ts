import { z } from 'zod'
import { NAME_MAX_LENGTH } from '../constants/app'
import { LANGUAGE_CODES } from '../constants/languages'

export const languageSchema = z.enum(LANGUAGE_CODES)

/** A person's name: trimmed, inner runs of spaces collapsed to one. */
export const personNameSchema = z
  .string()
  .transform((value) => value.trim().replace(/\s+/g, ' '))
  .pipe(z.string().min(1, 'Please enter a name.').max(NAME_MAX_LENGTH))

/** A document id taken from the address. */
export const idSchema = z.string().trim().min(1).max(200)
