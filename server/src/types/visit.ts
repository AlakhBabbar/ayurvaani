import type { ISODateString, LanguageCode } from './common'
import type { ChatTranscript } from './chat'
import type { Answer, ComplaintId, FollowUpQuestion } from './intake'
import type { Sex } from './people'

/**
 * intake: patient is still answering. waiting: submitted, in the queue.
 * in_consultation: a doctor has opened it. completed / cancelled: closed.
 */
export type VisitStatus = 'intake' | 'waiting' | 'in_consultation' | 'completed' | 'cancelled'

export type VisitPriority = 'emergency' | 'urgent' | 'routine'

/** Sort key for the queue: lower is seen first. */
export const PRIORITY_RANK: Record<VisitPriority, number> = { emergency: 0, urgent: 1, routine: 2 }

export interface RedFlag {
  ruleId: string
  severity: Exclude<VisitPriority, 'routine'>
  /** Short English reason shown to staff, e.g. "Chest pain with sweating". */
  label: string
}

export type SummaryStatus = 'none' | 'pending' | 'ready' | 'failed'

/** The case sheet the doctor reads. Always English. */
export interface VisitSummary {
  status: SummaryStatus
  /** ai: written by the language model. rules: assembled from the answers without AI. */
  source: 'ai' | 'rules' | null
  chiefComplaint: string
  history: string
  keyPoints: string[]
  ayurvedaNotes: string
  generatedAt: ISODateString | null
}

/** Copy of the patient's details taken at visit time, so lists never need a second lookup. */
export interface VisitPatient {
  name: string
  age: number | null
  sex: Sex | null
}

export interface Visit {
  id: string
  patientId: string
  patient: VisitPatient
  language: LanguageCode
  status: VisitStatus
  priority: VisitPriority
  complaintId: ComplaintId | null
  /** Queue token like "A-042". Null until the patient submits. */
  token: string | null
  redFlags: RedFlag[]
  /**
   * While waiting: the doctor this patient was assigned to, if any. Any doctor may still take
   * the patient. From in_consultation on: the doctor who is seeing them.
   */
  doctorId: string | null
  doctorName: string | null
  /** One English line on why this doctor was picked. Null when nobody was assigned. */
  assignmentReason: string | null
  doctorNotes: string
  summary: VisitSummary
  consentAcceptedAt: ISODateString
  createdAt: ISODateString
  submittedAt: ISODateString | null
  startedAt: ISODateString | null
  completedAt: ISODateString | null
  updatedAt: ISODateString
}

/** The slim row used by the doctor's queue. */
export type VisitListItem = Pick<
  Visit,
  | 'id'
  | 'patient'
  | 'language'
  | 'status'
  | 'priority'
  | 'complaintId'
  | 'token'
  | 'redFlags'
  | 'doctorId'
  | 'doctorName'
  | 'assignmentReason'
  | 'createdAt'
  | 'submittedAt'
>

/**
 * Everything about one visit: the record, its answers in interview order, any AI follow-ups,
 * and the conversation when the patient answered by talking or typing (null otherwise).
 */
export interface VisitDetail {
  visit: Visit
  answers: Answer[]
  followUps: FollowUpQuestion[]
  chat: ChatTranscript | null
}

/** Visits a doctor can list. `intake` and `cancelled` never show in the queue. */
export type QueueStatus = Extract<VisitStatus, 'waiting' | 'in_consultation' | 'completed'>

export type VisitCounts = Record<QueueStatus, number>
