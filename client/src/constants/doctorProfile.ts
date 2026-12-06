import type { ComplaintId, DepartmentId, PatientGroup } from '@/types'

/** Choices on the doctor's sign-up form, in the order shown. Labels live in i18n/en/doctorAuth.ts. */
export const DEPARTMENT_IDS: readonly DepartmentId[] = [
  'kayachikitsa',
  'panchakarma',
  'shalya',
  'shalakya',
  'prasuti_stri_roga',
  'kaumarbhritya',
  'agada_tantra',
  'swasthavritta',
]

export const FOCUS_AREA_IDS: readonly ComplaintId[] = [
  'fever',
  'cough_breath',
  'chest_pain',
  'stomach',
  'headache',
  'joint_pain',
  'skin',
  'other',
]

export const PATIENT_GROUPS: readonly PatientGroup[] = ['children', 'adults', 'elderly', 'pregnancy']

/** Limits the API enforces on sign-up. */
export const PASSWORD_MIN_LENGTH = 8
export const PASSWORD_MAX_LENGTH = 72
export const EMAIL_MAX_LENGTH = 254
export const QUALIFICATION_MAX_LENGTH = 120
export const EXPERIENCE_MAX_YEARS = 60
