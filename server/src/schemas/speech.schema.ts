import { z } from 'zod'
import { languageSchema } from './common.schema'

/** Longest text read aloud in one request; matches the longest assistant reply. */
const TTS_TEXT_MAX_LENGTH = 500

export const textToSpeechBodySchema = z.object({
  text: z.string().trim().min(1).max(TTS_TEXT_MAX_LENGTH),
  language: languageSchema,
})

export const speechToTextQuerySchema = z.object({
  language: z.union([languageSchema, z.literal('auto')]).default('auto'),
})
