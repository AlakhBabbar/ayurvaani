import type { Timestamp } from 'firebase-admin/firestore'
import type { AnswerValue, IntakeSection } from '../types'

/**
 * visits/{visitId}/answers/{questionId} - one document per question, so answering again
 * simply overwrites the earlier answer.
 */
export interface AnswerDoc {
  questionId: string
  section: IntakeSection
  /** script: a fixed question. ai: a follow-up written for this visit. */
  source: 'script' | 'ai'
  /** The question in English, for the doctor. */
  prompt: string
  value: AnswerValue
  /** The answer in plain English; free text stays in the patient's own words. */
  display: string
  /** Position in the interview. */
  order: number
  answeredAt: Timestamp
}
