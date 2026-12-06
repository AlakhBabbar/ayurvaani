import type { Query } from 'firebase-admin/firestore'
import { getDb } from '../config/firebase'
import { visitsCol } from '../models/collections'
import type {
  FollowUpQuestion,
  Paginated,
  Visit,
  VisitCounts,
  VisitListItem,
  VisitListQuery,
  VisitPatient,
} from '../types'
import type { VisitDoc } from '../models/visit.model'
import { notFound } from '../utils/errors'
import { now } from '../utils/time'
import { takeNextToken } from './counters.repo'
import { toVisit, toVisitListItem } from './mappers'

/** Fields that may change after a visit is created. */
export type VisitPatch = Partial<Omit<VisitDoc, 'patientId' | 'createdAt' | 'consentAcceptedAt'>>

export async function createVisit(data: VisitDoc): Promise<Visit> {
  const ref = visitsCol().doc()
  await ref.set(data)
  return toVisit(ref.id, data)
}

export async function getVisit(visitId: string): Promise<Visit | null> {
  const snapshot = await visitsCol().doc(visitId).get()
  const data = snapshot.data()
  return data ? toVisit(snapshot.id, data) : null
}

/** The AI follow-up questions stored on the visit; empty when there are none. */
export async function getFollowUps(visitId: string): Promise<FollowUpQuestion[]> {
  const snapshot = await visitsCol().doc(visitId).get()
  return snapshot.data()?.followUps ?? []
}

/** Applies the patch and bumps updatedAt. */
export async function updateVisit(visitId: string, patch: VisitPatch): Promise<void> {
  await visitsCol()
    .doc(visitId)
    .update({ ...patch, updatedAt: now() })
}

/** Updates single fields of the patient copy, so answers saved at the same time do not overwrite each other. */
export async function updateVisitPatient(
  visitId: string,
  fields: Partial<VisitPatient>,
): Promise<void> {
  await visitsCol()
    .doc(visitId)
    .update({
      ...(fields.age !== undefined && { 'patient.age': fields.age }),
      ...(fields.sex !== undefined && { 'patient.sex': fields.sex }),
      updatedAt: now(),
    })
}

/**
 * Reads the visit and writes the patch `decide` returns in one transaction, so the decision is
 * made on the latest state. `decide` may throw to refuse the change.
 */
export async function updateVisitChecked(
  visitId: string,
  decide: (current: VisitDoc) => VisitPatch,
): Promise<Visit> {
  const ref = visitsCol().doc(visitId)
  return getDb().runTransaction(async (tx) => {
    const current = (await tx.get(ref)).data()
    if (!current) throw notFound('Visit')
    const patch: VisitPatch = { ...decide(current), updatedAt: now() }
    tx.update(ref, patch)
    return toVisit(visitId, { ...current, ...patch })
  })
}

/**
 * Moves a visit out of intake with the next token of `day`, in one transaction.
 * When the visit already left intake it is returned unchanged with `submitted: false`.
 */
export async function submitVisitWithToken(
  visitId: string,
  day: string,
  build: (tokenNumber: number, current: VisitDoc) => VisitPatch,
): Promise<{ visit: Visit; submitted: boolean }> {
  const ref = visitsCol().doc(visitId)
  return getDb().runTransaction(async (tx) => {
    const current = (await tx.get(ref)).data()
    if (!current) throw notFound('Visit')
    if (current.status !== 'intake') return { visit: toVisit(visitId, current), submitted: false }
    const tokenNumber = await takeNextToken(tx, day)
    const patch: VisitPatch = { ...build(tokenNumber, current), updatedAt: now() }
    tx.update(ref, patch)
    return { visit: toVisit(visitId, { ...current, ...patch }), submitted: true }
  })
}

function queueQuery(status: VisitListQuery['status'], doctorId: string | null): Query<VisitDoc> {
  const byStatus = visitsCol().where('status', '==', status)
  return doctorId ? byStatus.where('doctorId', '==', doctorId) : byStatus
}

const millis = (time: VisitDoc['submittedAt']): number => time?.toMillis() ?? 0

/** Waiting and in-consultation: most urgent first, then longest waiting. Completed: newest first. */
function queueOrder(status: VisitListQuery['status']): (a: VisitDoc, b: VisitDoc) => number {
  if (status === 'completed') return (a, b) => millis(b.completedAt) - millis(a.completedAt)
  return (a, b) => a.priorityRank - b.priorityRank || millis(a.submittedAt) - millis(b.submittedAt)
}

/**
 * One page of the queue. `doctorId` is given only when the doctor asked for their own visits.
 * The query only matches on fields, which needs no database index; sorting and paging happen
 * here. That reads every visit with the status, which is fine for one clinic's queue.
 */
export async function listVisits(
  query: VisitListQuery,
  doctorId: string | null,
): Promise<Paginated<VisitListItem>> {
  const snapshot = await queueQuery(query.status, doctorId).get()
  const order = queueOrder(query.status)
  const sorted = snapshot.docs.sort((a, b) => order(a.data(), b.data()))
  const start = (query.page - 1) * query.pageSize
  return {
    items: sorted
      .slice(start, start + query.pageSize)
      .map((doc) => toVisitListItem(doc.id, doc.data())),
    page: query.page,
    pageSize: query.pageSize,
    total: sorted.length,
    totalPages: Math.max(1, Math.ceil(sorted.length / query.pageSize)),
  }
}

export async function countVisits(): Promise<VisitCounts> {
  const count = async (status: VisitListQuery['status']) =>
    (await queueQuery(status, null).count().get()).data().count
  const [waiting, inConsultation, completed] = await Promise.all([
    count('waiting'),
    count('in_consultation'),
    count('completed'),
  ])
  return { waiting, in_consultation: inConsultation, completed }
}

/** doctorId -> how many waiting visits are assigned to them. Counted here, like the queue is sorted here. */
export async function countWaitingByDoctor(): Promise<Map<string, number>> {
  const snapshot = await queueQuery('waiting', null).get()
  const counts = new Map<string, number>()
  for (const doc of snapshot.docs) {
    const { doctorId } = doc.data()
    if (doctorId) counts.set(doctorId, (counts.get(doctorId) ?? 0) + 1)
  }
  return counts
}
