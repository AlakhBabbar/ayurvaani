import { EMPTY_SUMMARY } from '../../models/visit.model'
import { getPatient, recordVisitStart } from '../../repositories/patients.repo'
import { createVisit } from '../../repositories/visits.repo'
import { PRIORITY_RANK } from '../../types'
import type { CreateVisitBody, Visit } from '../../types'
import type { Actor } from '../../types/express'
import { forbidden, notFound } from '../../utils/errors'
import { now } from '../../utils/time'

/** Opens a new visit in intake for the calling patient. */
export async function startVisit(actor: Actor, body: CreateVisitBody): Promise<Visit> {
  if (actor.role !== 'patient' || actor.id !== body.patientId) {
    throw forbidden('You can only start a visit for yourself.')
  }
  const patient = await getPatient(body.patientId)
  if (!patient) throw notFound('Patient')

  const at = now()
  const visit = await createVisit({
    patientId: patient.id,
    patient: { name: patient.name, age: patient.age, sex: patient.sex },
    language: body.language,
    status: 'intake',
    priority: 'routine',
    priorityRank: PRIORITY_RANK.routine,
    complaintId: null,
    token: null,
    tokenDate: null,
    redFlags: [],
    doctorId: null,
    doctorName: null,
    assignmentReason: null,
    doctorNotes: '',
    summary: EMPTY_SUMMARY,
    followUps: [],
    consentAcceptedAt: at,
    createdAt: at,
    submittedAt: null,
    startedAt: null,
    completedAt: null,
    updatedAt: at,
  })
  await recordVisitStart(patient.id, body.language)
  return visit
}
