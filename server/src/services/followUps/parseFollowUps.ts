import { z } from 'zod'
import type { FollowUpOption, FollowUpQuestion } from '../../types'
import { FOLLOW_UP_ID_PREFIX } from '../../content/intake/ids'

const PROMPT_MAX_LENGTH = 200
const LABEL_MAX_LENGTH = 60
const MIN_OPTIONS = 2
const MAX_OPTIONS = 5

const cappedText = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .transform((text) => text.slice(0, max))

const optionSchema = z.object({
  label: cappedText(LABEL_MAX_LENGTH),
  labelEn: cappedText(LABEL_MAX_LENGTH),
})

const questionSchema = z.object({
  kind: z.enum(['single', 'text']),
  prompt: cappedText(PROMPT_MAX_LENGTH),
  promptEn: cappedText(PROMPT_MAX_LENGTH),
  options: z.array(z.unknown()).optional(),
})

/** The outer reply is checked loosely so one bad question does not throw away the rest. */
export const followUpReplySchema = z.object({ questions: z.array(z.unknown()) })

function parseOptions(raw: unknown[] | undefined): FollowUpOption[] | null {
  const options = (raw ?? [])
    .map((item) => optionSchema.safeParse(item))
    .filter((result) => result.success)
    .map((result, index) => ({ id: `o${index + 1}`, ...result.data }))
  if (options.length < MIN_OPTIONS || options.length > MAX_OPTIONS) return null
  return options
}

/**
 * Turns the model's questions into stored follow-ups: drops malformed ones, caps lengths
 * and count, and assigns ids (`followup.1`, ... and `o1`, ...). Text questions carry no
 * options key at all, so nothing undefined reaches the database.
 */
export function parseFollowUps(raw: readonly unknown[], maxQuestions: number): FollowUpQuestion[] {
  const questions: FollowUpQuestion[] = []
  for (const item of raw) {
    if (questions.length >= maxQuestions) break
    const parsed = questionSchema.safeParse(item)
    if (!parsed.success) continue
    const { kind, prompt, promptEn } = parsed.data
    const id = `${FOLLOW_UP_ID_PREFIX}${questions.length + 1}`
    if (kind === 'text') {
      questions.push({ id, kind, prompt, promptEn })
      continue
    }
    const options = parseOptions(parsed.data.options)
    if (options) questions.push({ id, kind, prompt, promptEn, options })
  }
  return questions
}
