import { z } from 'zod'
import { DEPARTMENT_IDS, PATIENT_GROUPS } from '../constants/departments'
import { COMPLAINT_IDS } from '../content/intake/ids'
import type { ComplaintId } from '../types'
import { languageSchema, personNameSchema } from './common.schema'

const complaintSchema = z.enum(COMPLAINT_IDS as readonly [ComplaintId, ...ComplaintId[]])

/** A list with no repeated entries. */
function uniqueList<T extends z.ZodType>(item: T, min = 0, message?: string) {
  return z
    .array(item)
    .min(min, message)
    .refine((list) => new Set(list).size === list.length, 'Each choice may appear only once.')
}

/** Trimmed and lower-cased, so the same address always means the same account. */
export const emailSchema = z
  .string()
  .transform((value) => value.trim().toLowerCase())
  .pipe(z.email('Please enter a valid email.').max(254))

export const doctorProfileSchema = z.object({
  departments: uniqueList(z.enum(DEPARTMENT_IDS), 1, 'Pick at least one department.'),
  focusAreas: uniqueList(complaintSchema),
  languages: uniqueList(languageSchema, 1, 'Pick at least one language.'),
  patientGroups: uniqueList(z.enum(PATIENT_GROUPS), 1, 'Pick at least one group of patients.'),
  yearsOfExperience: z.number().int().min(0).max(60),
  qualification: z.string().trim().min(1, 'Please enter your qualification.').max(120),
  seesEmergencies: z.boolean(),
})

export const doctorSignupBodySchema = z.object({
  name: personNameSchema,
  email: emailSchema,
  password: z.string().min(8, 'Use at least 8 characters.').max(72, 'Use at most 72 characters.'),
  profile: doctorProfileSchema,
})

/** Login only checks the shape: a wrong length simply fails to match, with the same message. */
export const loginBodySchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(200),
})
