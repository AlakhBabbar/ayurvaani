import { getDoctor } from '../../repositories/doctors.repo'
import { updateVisitChecked } from '../../repositories/visits.repo'
import type { VisitPatch } from '../../repositories/visits.repo'
import type { UpdateVisitBody, Visit } from '../../types'
import type { Actor } from '../../types/express'
import { forbidden } from '../../utils/errors'
import { now } from '../../utils/time'
import { planDoctorUpdate } from './rules'

/**
 * A doctor claims, completes or hands back a visit, or edits notes. The check and the write run
 * in one transaction, so two doctors can never both claim the same patient.
 */
export async function updateVisitByDoctor(
  actor: Actor,
  visitId: string,
  change: UpdateVisitBody,
): Promise<Visit> {
  const doctor = change.status === 'in_consultation' ? await getDoctor(actor.id) : null

  return updateVisitChecked(visitId, (current) => {
    const plan = planDoctorUpdate(current, change, actor.id)
    const patch: VisitPatch = plan.notes === undefined ? {} : { doctorNotes: plan.notes }
    if (plan.move === 'claim') {
      if (!doctor) throw forbidden('Please sign in as a doctor first.')
      return {
        ...patch,
        status: 'in_consultation',
        doctorId: doctor.id,
        doctorName: doctor.name,
        // The reason explains the assigned doctor; it no longer fits when someone else takes over.
        ...(current.doctorId !== doctor.id && { assignmentReason: null }),
        startedAt: now(),
      }
    }
    if (plan.move === 'complete') return { ...patch, status: 'completed', completedAt: now() }
    if (plan.move === 'handBack') {
      return {
        ...patch,
        status: 'waiting',
        doctorId: null,
        doctorName: null,
        assignmentReason: null,
        startedAt: null,
      }
    }
    return patch
  })
}
