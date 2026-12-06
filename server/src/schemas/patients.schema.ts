import { z } from 'zod'
import { idSchema, languageSchema, personNameSchema } from './common.schema'

export const createPatientBodySchema = z.object({
  name: personNameSchema,
  language: languageSchema,
})

export const patientParamsSchema = z.object({ patientId: idSchema })
