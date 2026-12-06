import type { Timestamp } from 'firebase-admin/firestore'
import type { LanguageCode, Sex } from '../types'

/** patients/{patientId} - the document id is generated. */
export interface PatientDoc {
  name: string
  /** Lower-case copy of the name, for searching by prefix later. */
  nameLower: string
  language: LanguageCode
  /** Learned from the intake answers; null until the patient has answered. */
  age: number | null
  sex: Sex | null
  visitCount: number
  createdAt: Timestamp
  updatedAt: Timestamp
}
