import type { CreatePatientBody, Patient, PatientSession } from '@/types'
import { request, type Actor } from './request'

/** POST /patients: registers a patient and returns them with their session token. */
export function createPatient(body: CreatePatientBody): Promise<PatientSession> {
  return request<PatientSession>('/patients', { method: 'POST', body })
}

/** GET /patients/:patientId */
export function getPatient(patientId: string, actor: Actor): Promise<Patient> {
  return request<Patient>(`/patients/${encodeURIComponent(patientId)}`, { actor })
}
