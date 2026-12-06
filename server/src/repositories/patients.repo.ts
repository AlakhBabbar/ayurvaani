import { FieldValue } from 'firebase-admin/firestore'
import type { PatientDoc } from '../models/patient.model'
import { patientsCol } from '../models/collections'
import type { LanguageCode, Patient } from '../types'
import { now } from '../utils/time'
import { toPatient } from './mappers'

/** Details learned from the intake answers. */
export type PatientPatch = Partial<Pick<PatientDoc, 'age' | 'sex'>>

export async function createPatient(data: PatientDoc): Promise<Patient> {
  const ref = patientsCol().doc()
  await ref.set(data)
  return toPatient(ref.id, data)
}

export async function getPatient(patientId: string): Promise<Patient | null> {
  const snapshot = await patientsCol().doc(patientId).get()
  const data = snapshot.data()
  return data ? toPatient(snapshot.id, data) : null
}

/** Applies the patch and bumps updatedAt. */
export async function updatePatient(patientId: string, patch: PatientPatch): Promise<void> {
  await patientsCol()
    .doc(patientId)
    .update({ ...patch, updatedAt: now() })
}

/** Counts a new visit and remembers the language picked for it. */
export async function recordVisitStart(patientId: string, language: LanguageCode): Promise<void> {
  await patientsCol()
    .doc(patientId)
    .update({ language, visitCount: FieldValue.increment(1), updatedAt: now() })
}
