import { chatStrings } from './chat'
import { commonStrings } from './common'
import { doctorAuthStrings } from './doctorAuth'
import { doctorQueueStrings } from './doctorQueue'
import { doctorVisitStrings } from './doctorVisit'
import { entryStrings } from './entry'
import { finishStrings } from './finish'
import { intakeUiStrings } from './intakeUi'

/**
 * Every piece of screen text, grouped by namespace. English is the source: other languages
 * are made from it by the server, stored in the database, and fetched one namespace at a time.
 * The intake questions are not here; they come from the server already translated.
 */
export const SOURCE_STRINGS = {
  common: commonStrings,
  entry: entryStrings,
  intakeUi: intakeUiStrings,
  finish: finishStrings,
  chat: chatStrings,
  doctorAuth: doctorAuthStrings,
  doctorQueue: doctorQueueStrings,
  doctorVisit: doctorVisitStrings,
} as const

export type Namespace = keyof typeof SOURCE_STRINGS

export type StringKey<N extends Namespace> = keyof (typeof SOURCE_STRINGS)[N] & string

/** The doctor's screens stay in English, so these are never sent for translation. */
export const ENGLISH_ONLY_NAMESPACES: readonly Namespace[] = ['doctorAuth', 'doctorQueue', 'doctorVisit']
