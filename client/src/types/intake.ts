import type { LanguageCode } from './common'

/** Order the sections are asked in. Follow-ups slot in right after the complaint questions. */
export type IntakeSection = 'basics' | 'complaint' | 'followup' | 'history' | 'ayurveda'

export type ComplaintId =
  | 'fever'
  | 'cough_breath'
  | 'chest_pain'
  | 'stomach'
  | 'headache'
  | 'joint_pain'
  | 'skin'
  | 'other'

/**
 * single: pick one option. multi: pick any. scale: 0-10.
 * number: a whole number (age). text: spoken or typed free text.
 */
export type QuestionKind = 'single' | 'multi' | 'scale' | 'number' | 'text'

export interface IntakeOption {
  /** Stable id stored in answers. */
  id: string
  /** Label in the requested language. */
  label: string
  /** Name of the picture for this option. Unknown names fall back to a plain tile. */
  icon?: string
  /** For multi questions: picking this clears the others ("None of these"). */
  exclusive?: boolean
}

/** Show a question only when an earlier choice answer includes one of these option ids. */
export interface ShowIf {
  questionId: string
  anyOf: string[]
}

/** A fixed intake question, with its text already in the requested language. */
export interface IntakeQuestion {
  id: string
  section: Exclude<IntakeSection, 'followup'>
  kind: QuestionKind
  prompt: string
  hint?: string
  options?: IntakeOption[]
  /** Bounds for scale and number questions. */
  min?: number
  max?: number
  required: boolean
  showIf?: ShowIf
}

/** The whole question script in one language, as served by GET /intake/script/:lang. */
export interface IntakeScript {
  lang: LanguageCode
  /** Changes when the questions or their text change. */
  version: string
  /** In the order they are asked. */
  questions: IntakeQuestion[]
}

/** A question written by the AI for this visit, already in the patient's language. */
export interface FollowUpQuestion {
  id: string
  kind: 'single' | 'text'
  prompt: string
  /** Same question in English, shown to the doctor. */
  promptEn: string
  options?: FollowUpOption[]
}

export interface FollowUpOption {
  id: string
  label: string
  labelEn: string
}

export type AnswerValue =
  | { kind: 'choice'; optionIds: string[] }
  | { kind: 'scale'; value: number }
  | { kind: 'number'; value: number }
  | { kind: 'text'; text: string; language: LanguageCode }

/** questionId -> value. */
export type AnswerMap = Readonly<Record<string, AnswerValue>>

export interface Answer {
  questionId: string
  section: IntakeSection
  source: 'script' | 'ai'
  /** The question in English, for the doctor. */
  prompt: string
  value: AnswerValue
  /** The answer in plain English ("Fever, Cough", "7 out of 10"). Free text is put into English here; `value` keeps the patient's own words. */
  display: string
  /** Position in the interview, used to list answers in the order they were asked. */
  order: number
  answeredAt: string
}
