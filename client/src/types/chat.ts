import type { ISODateString, LanguageCode } from './common'

/**
 * The talk-or-type way of answering the intake questions. The patient says things in their own
 * words; the assistant works out which fixed questions that answers and asks for the rest.
 * Answers land in the same place as the step-by-step screens, so review and sending are shared.
 */

export type ChatRole = 'patient' | 'assistant'

export interface ChatMessage {
  id: string
  role: ChatRole
  /** As the patient reads it: their own words, or the assistant's reply in their language. */
  text: string
  /** The same message in English, as the assistant and the doctor read it. */
  english: string
  language: LanguageCode
  at: ISODateString
}

export interface ChatProgress {
  /** Fixed questions answered so far, and how many apply to this patient. */
  answered: number
  total: number
  /** True when no required question is left: the patient can review and send. */
  complete: boolean
}

/** The conversation of one visit, as the patient's screen shows it. */
export interface ChatState {
  messages: ChatMessage[]
  progress: ChatProgress
  /** Language the assistant is replying in. Follows what the patient writes or speaks. */
  language: LanguageCode
}

export interface SendChatBody {
  /** What the patient typed, or the transcript of what they said. */
  text: string
  /** Language of the screen, or the one speech recognition heard. The server may detect another. */
  language: LanguageCode
}

/** One exchange: the patient's message as stored, and the assistant's reply. */
export interface ChatTurn {
  patient: ChatMessage
  assistant: ChatMessage
  progress: ChatProgress
  language: LanguageCode
}

/** The conversation as the doctor reads it. Always English. */
export interface ChatTranscript {
  /** Short facts the assistant kept while talking to the patient. */
  notes: string[]
  messages: Pick<ChatMessage, 'id' | 'role' | 'english' | 'at'>[]
}

/** Read `text` aloud in `language`. The reply is the audio itself (audio/mpeg), not JSON. */
export interface TextToSpeechBody {
  text: string
  language: LanguageCode
}

/** What speech recognition heard. */
export interface SpeechToTextResponse {
  /** The transcript in the language that was spoken. Empty when nothing was heard. */
  text: string
  /** The language heard, when it is one the app supports; otherwise null. */
  language: LanguageCode | null
}
