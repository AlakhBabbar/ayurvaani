import type { Timestamp } from 'firebase-admin/firestore'
import type {
  ComplaintId,
  FollowUpQuestion,
  LanguageCode,
  RedFlag,
  SummaryStatus,
  VisitPatient,
  VisitPriority,
  VisitStatus,
} from '../types'

/** The doctor's case sheet, kept inside the visit so opening a visit is a single read. */
export interface VisitSummaryDoc {
  status: SummaryStatus
  source: 'ai' | 'rules' | null
  chiefComplaint: string
  history: string
  keyPoints: string[]
  ayurvedaNotes: string
  generatedAt: Timestamp | null
}

/** visits/{visitId} - the document id is generated. */
export interface VisitDoc {
  patientId: string
  /** Copy of the patient's details at visit time. Updated when age or sex is answered. */
  patient: VisitPatient
  language: LanguageCode
  status: VisitStatus
  priority: VisitPriority
  /** 0 emergency, 1 urgent, 2 routine. Stored so the queue can be sorted by the database. */
  priorityRank: number
  complaintId: ComplaintId | null
  /** Queue token such as "A-042"; null while the patient is still answering. */
  token: string | null
  /** Hospital day the token belongs to, "YYYY-MM-DD"; null until submitted. */
  tokenDate: string | null
  redFlags: RedFlag[]
  /** While waiting: the assigned doctor, if any. From in_consultation on: the doctor seeing them. */
  doctorId: string | null
  doctorName: string | null
  /** One English line on why the doctor was assigned; null when nobody was. Missing on older visits. */
  assignmentReason: string | null
  doctorNotes: string
  summary: VisitSummaryDoc
  /** Extra questions written by the AI for this visit. Empty when AI is off. */
  followUps: FollowUpQuestion[]
  consentAcceptedAt: Timestamp
  createdAt: Timestamp
  submittedAt: Timestamp | null
  startedAt: Timestamp | null
  completedAt: Timestamp | null
  updatedAt: Timestamp
}

export const EMPTY_SUMMARY: VisitSummaryDoc = {
  status: 'none',
  source: null,
  chiefComplaint: '',
  history: '',
  keyPoints: [],
  ayurvedaNotes: '',
  generatedAt: null,
}
