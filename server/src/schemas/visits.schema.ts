import { z } from 'zod'
import {
  DEFAULT_PAGE_SIZE,
  DOCTOR_NOTES_MAX_LENGTH,
  MAX_PAGE_SIZE,
  TEXT_ANSWER_MAX_LENGTH,
} from '../constants/app'
import { idSchema, languageSchema } from './common.schema'

const queueStatusSchema = z.enum(['waiting', 'in_consultation', 'completed'])

export const createVisitBodySchema = z.object({
  patientId: idSchema,
  language: languageSchema,
  consentAccepted: z.literal(true, 'Consent is needed to start a visit.'),
})

export const visitParamsSchema = z.object({ visitId: idSchema })

export const answerParamsSchema = z.object({ visitId: idSchema, questionId: idSchema })

const answerValueSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('choice'), optionIds: z.array(z.string().min(1).max(100)).max(50) }),
  z.object({ kind: z.literal('scale'), value: z.number().finite() }),
  z.object({ kind: z.literal('number'), value: z.number().finite() }),
  z.object({
    kind: z.literal('text'),
    text: z.string().trim().max(TEXT_ANSWER_MAX_LENGTH),
    language: languageSchema,
  }),
])

export const saveAnswerBodySchema = z.object({ value: answerValueSchema })

const flagSchema = z
  .enum(['1', '0', 'true', 'false'])
  .optional()
  .transform((value) => value === '1' || value === 'true')

export const visitListQuerySchema = z.object({
  status: queueStatusSchema.default('waiting'),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
  mine: flagSchema,
})

export const updateVisitBodySchema = z
  .object({
    status: queueStatusSchema.optional(),
    doctorNotes: z.string().max(DOCTOR_NOTES_MAX_LENGTH).optional(),
  })
  .refine((body) => body.status !== undefined || body.doctorNotes !== undefined, {
    message: 'Send a new status or notes.',
  })
