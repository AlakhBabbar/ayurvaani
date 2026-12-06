import type { IntakeStringKey } from '../content/intake/strings'
import type { IntakeSection, QuestionKind, ShowIf } from './intake'

/** One answer option of a fixed question, before its label is put into a language. */
export interface ScriptOption {
  /** Stable id stored in answers. Never rename once data exists. */
  id: string
  labelKey: IntakeStringKey
  /** Name of the picture the web app shows for this option. */
  icon?: string
  /** For multi questions: picking this clears the others ("None of these"). */
  exclusive?: boolean
}

/** A fixed intake question as written in the script. Its text lives in content/intake/strings. */
export interface ScriptQuestion {
  id: string
  section: Exclude<IntakeSection, 'followup'>
  kind: QuestionKind
  promptKey: IntakeStringKey
  hintKey?: IntakeStringKey
  options?: readonly ScriptOption[]
  /** Bounds for scale and number questions. */
  min?: number
  max?: number
  required: boolean
  showIf?: ShowIf
}
