import { z } from 'zod'
import {
  CHARS_PER_TOKEN,
  CHAT_HISTORY_TOKEN_LIMIT,
  CHAT_KEEP_RECENT_MESSAGES,
  CHAT_MAX_ASKS,
  CHAT_MAX_NOTES,
  CHAT_NOTE_MAX_CHARS,
} from '../../constants/chat'
import { INTAKE_SCRIPT } from '../../content/intake/script'
import { intakeStrings } from '../../content/intake/strings'
import type { AnswerMap, AnswerValue, ChatProgress } from '../../types'
import type { ScriptQuestion } from '../../types/intakeScript'
import { getVisibleQuestions, isAnswerValid } from '../intake/flow'

/** Small pure rules behind the talk-or-type intake, kept free of the database so they can be tested. */

/** One answer as the model gives it. A malformed one becomes null instead of failing the reply. */
const extractedSchema = z
  .object({
    id: z.string(),
    options: z.array(z.string()).optional(),
    number: z.number().optional(),
    text: z.string().optional(),
  })
  .nullable()
  .catch(null)

export type ExtractedAnswer = NonNullable<z.infer<typeof extractedSchema>>

/** The model's reply to one turn. */
export const turnReplySchema = z.object({
  answers: z.array(extractedSchema).catch([]),
  notes: z.array(z.string()).catch([]),
  asks: z.array(z.string()).catch([]),
  reply: z.string().trim().min(1),
})

export type TurnReply = z.infer<typeof turnReplySchema>

export const compactReplySchema = z.object({ summary: z.string().trim() })

export const estimateTokens = (text: string) => Math.ceil(text.length / CHARS_PER_TOKEN)

/**
 * Where the un-summarised history should start after this turn's budget check: null when it
 * still fits, otherwise the index that keeps only the last few messages word for word.
 */
export function planCompaction(
  messages: readonly { english: string }[],
  historyStart: number,
): number | null {
  const recent = messages.slice(historyStart)
  if (recent.length <= CHAT_KEEP_RECENT_MESSAGES) return null
  const tokens = estimateTokens(recent.map((message) => message.english).join('\n'))
  return tokens > CHAT_HISTORY_TOKEN_LIMIT ? messages.length - CHAT_KEEP_RECENT_MESSAGES : null
}

/** The model's answer as a stored value for the question, or null when it does not fit. */
export function toAnswerValue(question: ScriptQuestion, answer: ExtractedAnswer): AnswerValue | null {
  let value: AnswerValue | null = null
  if ((question.kind === 'single' || question.kind === 'multi') && answer.options) {
    // The model sometimes sends the English label (for answered questions it never saw the ids).
    const ids = answer.options.map((picked) => {
      const label = picked.trim().toLowerCase()
      const option = question.options?.find(
        (candidate) => intakeStrings[candidate.labelKey].toLowerCase() === label,
      )
      return option?.id ?? picked
    })
    value = { kind: 'choice', optionIds: [...new Set(ids)] }
  } else if ((question.kind === 'scale' || question.kind === 'number') && answer.number !== undefined) {
    value = { kind: question.kind, value: answer.number }
  } else if (question.kind === 'text' && answer.text) {
    value = { kind: 'text', text: answer.text.trim(), language: 'en' }
  }
  return value && isAnswerValid(question, value) ? value : null
}

/**
 * The answers worth saving from a model reply, in script order: each must belong to a question
 * the patient sees (counting answers picked just before it), be valid, and differ from what is saved.
 */
export function pickAnswers(
  extracted: readonly (ExtractedAnswer | null)[],
  saved: AnswerMap,
): { questionId: string; value: AnswerValue }[] {
  const byId = new Map<string, ExtractedAnswer>()
  for (const answer of extracted) if (answer) byId.set(answer.id, answer)

  const merged: Record<string, AnswerValue> = { ...saved }
  const picked: { questionId: string; value: AnswerValue }[] = []
  for (const question of INTAKE_SCRIPT) {
    const answer = byId.get(question.id)
    if (!answer) continue
    if (!getVisibleQuestions(merged).some((visible) => visible.id === question.id)) continue
    const value = toAnswerValue(question, answer)
    if (!value || JSON.stringify(value) === JSON.stringify(merged[question.id])) continue
    merged[question.id] = value
    picked.push({ questionId: question.id, value })
  }
  return picked
}

/** Questions still to ask: unanswered, minus optional ones the patient let pass twice. */
export function openQuestions(
  visible: readonly ScriptQuestion[],
  answers: AnswerMap,
  askCounts: Readonly<Record<string, number>>,
): ScriptQuestion[] {
  return visible.filter(
    (question) =>
      !(question.id in answers) && (question.required || (askCounts[question.id] ?? 0) < CHAT_MAX_ASKS),
  )
}

/**
 * Counts of the questions that apply. Complete when every required one is answered and every
 * optional one is answered or was asked in an earlier turn (the patient chose not to say).
 */
export function chatProgress(
  visible: readonly ScriptQuestion[],
  answers: AnswerMap,
  askCounts: Readonly<Record<string, number>>,
): ChatProgress {
  const answered = visible.filter((question) => question.id in answers).length
  const complete = visible.every(
    (question) =>
      question.id in answers || (!question.required && (askCounts[question.id] ?? 0) > 0),
  )
  return { answered, total: visible.length, complete }
}

/** Adds one to each open question the reply asked about. */
export function countAsks(
  askCounts: Readonly<Record<string, number>>,
  asks: readonly string[],
  open: readonly ScriptQuestion[],
): Record<string, number> {
  const counts = { ...askCounts }
  for (const id of new Set(asks)) {
    if (open.some((question) => question.id === id)) counts[id] = (counts[id] ?? 0) + 1
  }
  return counts
}

/** Adds new notes to the scratchpad: trimmed, capped, no repeats, oldest dropped past the limit. */
export function mergeNotes(notes: readonly string[], fresh: readonly string[]): string[] {
  const merged = [...notes]
  for (const raw of fresh) {
    const note = raw.trim().replace(/\s+/g, ' ').slice(0, CHAT_NOTE_MAX_CHARS)
    if (note && !merged.some((kept) => kept.toLowerCase() === note.toLowerCase())) merged.push(note)
  }
  return merged.slice(-CHAT_MAX_NOTES)
}
