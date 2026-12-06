import { getDb } from '../config/firebase'
import type { Answer } from '../types'
import type { AnswerDoc } from '../models/answer.model'
import { answersCol } from '../models/collections'
import { toAnswer } from './mappers'

/** All answers of a visit, in interview order. */
export async function listAnswers(visitId: string): Promise<Answer[]> {
  const snapshot = await answersCol(visitId).orderBy('order').get()
  return snapshot.docs.map((doc) => toAnswer(doc.data()))
}

/** Removes the answers to the given questions. */
export async function deleteAnswers(visitId: string, questionIds: readonly string[]): Promise<void> {
  const batch = getDb().batch()
  for (const questionId of questionIds) batch.delete(answersCol(visitId).doc(questionId))
  await batch.commit()
}

/** Saves an answer, replacing any earlier answer to the same question. */
export async function saveAnswer(visitId: string, answer: AnswerDoc): Promise<Answer> {
  await answersCol(visitId).doc(answer.questionId).set(answer)
  return toAnswer(answer)
}
