import type { AnswerDoc } from '../models/answer.model'
import type { DoctorDoc } from '../models/doctor.model'
import type { PatientDoc } from '../models/patient.model'
import type { VisitDoc, VisitSummaryDoc } from '../models/visit.model'
import type {
  Answer,
  Doctor,
  Patient,
  Visit,
  VisitListItem,
  VisitSummary,
} from '../types'
import { toIso } from '../utils/time'

/** Turns stored documents (with Firestore Timestamps) into the JSON shapes the API sends. */

export function toPatient(id: string, doc: PatientDoc): Patient {
  return {
    id,
    name: doc.name,
    language: doc.language,
    age: doc.age,
    sex: doc.sex,
    visitCount: doc.visitCount,
    createdAt: toIso(doc.createdAt),
    updatedAt: toIso(doc.updatedAt),
  }
}

export function toDoctor(id: string, doc: DoctorDoc): Doctor {
  return {
    id,
    name: doc.name,
    email: doc.email,
    profile: doc.profile,
    createdAt: toIso(doc.createdAt),
    lastSeenAt: toIso(doc.lastSeenAt),
  }
}

export function toSummary(doc: VisitSummaryDoc): VisitSummary {
  return {
    status: doc.status,
    source: doc.source,
    chiefComplaint: doc.chiefComplaint,
    history: doc.history,
    keyPoints: doc.keyPoints,
    ayurvedaNotes: doc.ayurvedaNotes,
    generatedAt: toIso(doc.generatedAt),
  }
}

export function toVisitListItem(id: string, doc: VisitDoc): VisitListItem {
  return {
    id,
    patient: doc.patient,
    language: doc.language,
    status: doc.status,
    priority: doc.priority,
    complaintId: doc.complaintId,
    token: doc.token,
    redFlags: doc.redFlags,
    doctorId: doc.doctorId,
    doctorName: doc.doctorName,
    // Visits saved before doctors were assigned have no reason field.
    assignmentReason: doc.assignmentReason ?? null,
    createdAt: toIso(doc.createdAt),
    submittedAt: toIso(doc.submittedAt),
  }
}

export function toVisit(id: string, doc: VisitDoc): Visit {
  return {
    ...toVisitListItem(id, doc),
    patientId: doc.patientId,
    doctorNotes: doc.doctorNotes,
    summary: toSummary(doc.summary),
    consentAcceptedAt: toIso(doc.consentAcceptedAt),
    startedAt: toIso(doc.startedAt),
    completedAt: toIso(doc.completedAt),
    updatedAt: toIso(doc.updatedAt),
  }
}

export function toAnswer(doc: AnswerDoc): Answer {
  return {
    questionId: doc.questionId,
    section: doc.section,
    source: doc.source,
    prompt: doc.prompt,
    value: doc.value,
    display: doc.display,
    order: doc.order,
    answeredAt: toIso(doc.answeredAt),
  }
}
