import type { ComplaintId } from '../../types'

/** Question ids other code depends on. The script must contain a question for each. */
export const QUESTION_IDS = {
  /** number: age in years. Copied onto the patient and the visit. */
  age: 'basics.age',
  /** single: option ids are the Sex values ('female' | 'male' | 'other'). */
  sex: 'basics.sex',
  /** single: option ids are the ComplaintId values. Decides which complaint questions follow. */
  complaint: 'complaint.main',
} as const

export const COMPLAINT_IDS: readonly ComplaintId[] = [
  'fever',
  'cough_breath',
  'chest_pain',
  'stomach',
  'headache',
  'joint_pain',
  'skin',
  'other',
]

/** Follow-up question ids are `followup.1`, `followup.2`, ... */
export const FOLLOW_UP_ID_PREFIX = 'followup.'
