import { createPatient, getPatient } from '../repositories/patients.repo'
import type { CreatePatientBody, Patient, PatientSession } from '../types'
import type { Actor } from '../types/express'
import { forbidden, notFound } from '../utils/errors'
import { now } from '../utils/time'
import { signToken } from '../utils/tokens'

/** Always a new patient (the kiosk only asks for a name), signed in for this visit. */
export async function registerPatient(body: CreatePatientBody): Promise<PatientSession> {
  const at = now()
  const patient = await createPatient({
    name: body.name,
    nameLower: body.name.toLowerCase(),
    language: body.language,
    age: null,
    sex: null,
    visitCount: 0,
    createdAt: at,
    updatedAt: at,
  })
  return { patient, token: signToken({ role: 'patient', id: patient.id }) }
}

/** Patients may read only themselves; doctors may read anyone. */
export async function getPatientFor(actor: Actor, patientId: string): Promise<Patient> {
  if (actor.role === 'patient' && actor.id !== patientId) {
    throw forbidden('You can only see your own details.')
  }
  const patient = await getPatient(patientId)
  if (!patient) throw notFound('Patient')
  return patient
}
