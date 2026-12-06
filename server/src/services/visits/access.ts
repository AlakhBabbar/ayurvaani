import { getVisit } from '../../repositories/visits.repo'
import type { Visit } from '../../types'
import type { Actor } from '../../types/express'
import { conflict, forbidden, notFound } from '../../utils/errors'

export async function loadVisit(visitId: string): Promise<Visit> {
  const visit = await getVisit(visitId)
  if (!visit) throw notFound('Visit')
  return visit
}

export function isOwner(actor: Actor, visit: Visit): boolean {
  return actor.role === 'patient' && actor.id === visit.patientId
}

/** The visit, if the caller is the patient it belongs to. */
export async function loadOwnVisit(actor: Actor, visitId: string): Promise<Visit> {
  const visit = await loadVisit(visitId)
  if (!isOwner(actor, visit)) throw forbidden('This visit belongs to someone else.')
  return visit
}

/** The visit, if the caller owns it and is still answering questions. */
export async function loadOwnIntakeVisit(actor: Actor, visitId: string): Promise<Visit> {
  const visit = await loadOwnVisit(actor, visitId)
  if (visit.status !== 'intake') throw conflict('The questions for this visit are already sent.')
  return visit
}
