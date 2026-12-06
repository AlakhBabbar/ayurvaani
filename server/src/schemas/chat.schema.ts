import { z } from 'zod'
import { CHAT_INPUT_MAX_CHARS } from '../constants/chat'
import { languageSchema } from './common.schema'

export const sendChatBodySchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, 'Please write or say something.')
    .max(CHAT_INPUT_MAX_CHARS, `Please keep it under ${CHAT_INPUT_MAX_CHARS} characters.`),
  language: languageSchema,
})
