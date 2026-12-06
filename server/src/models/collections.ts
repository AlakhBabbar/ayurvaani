/**
 * The database layout. Every collection the app uses is named and typed here.
 *
 *   patients/{patientId}                      one person who has checked in
 *   doctors/{doctorId}                        one doctor account; the id is a hash of the email
 *   visits/{visitId}                          one trip to the OPD: status, queue token, summary
 *   visits/{visitId}/answers/{questionId}     one answered intake question
 *   dailyCounters/{YYYY-MM-DD}                last queue token handed out that day
 *   translationBundles/{lang}_{namespace}     UI text in one language for one screen group
 *   chats/{visitId}                           the talk-or-type conversation of a visit
 *
 * Rules of thumb used here:
 * - A visit carries a copy of the patient's name, age and sex, so the queue is one query.
 * - Answers sit in a sub-collection so the visit document stays small as the interview grows
 *   and each answer is saved on its own.
 * - Answers store option ids, not words, so they mean the same thing in every language.
 */
import type {
  CollectionReference,
  DocumentData,
  FirestoreDataConverter,
  QueryDocumentSnapshot,
} from 'firebase-admin/firestore'
import { getDb } from '../config/firebase'
import type { AnswerDoc } from './answer.model'
import type { ChatDoc } from './chat.model'
import type { DailyCounterDoc } from './counter.model'
import type { DoctorDoc } from './doctor.model'
import type { PatientDoc } from './patient.model'
import type { TranslationBundleDoc } from './translation.model'
import type { VisitDoc } from './visit.model'

/** Documents are stored exactly as their model type describes, so the converter only adds types. */
function typed<T extends DocumentData>(): FirestoreDataConverter<T> {
  return {
    toFirestore: (data: T) => data,
    fromFirestore: (snapshot: QueryDocumentSnapshot) => snapshot.data() as T,
  }
}

export const patientsCol = (): CollectionReference<PatientDoc> =>
  getDb().collection('patients').withConverter(typed<PatientDoc>())

export const doctorsCol = (): CollectionReference<DoctorDoc> =>
  getDb().collection('doctors').withConverter(typed<DoctorDoc>())

export const visitsCol = (): CollectionReference<VisitDoc> =>
  getDb().collection('visits').withConverter(typed<VisitDoc>())

export const answersCol = (visitId: string): CollectionReference<AnswerDoc> =>
  getDb().collection('visits').doc(visitId).collection('answers').withConverter(typed<AnswerDoc>())

export const dailyCountersCol = (): CollectionReference<DailyCounterDoc> =>
  getDb().collection('dailyCounters').withConverter(typed<DailyCounterDoc>())

export const translationBundlesCol = (): CollectionReference<TranslationBundleDoc> =>
  getDb().collection('translationBundles').withConverter(typed<TranslationBundleDoc>())

export const chatsCol = (): CollectionReference<ChatDoc> =>
  getDb().collection('chats').withConverter(typed<ChatDoc>())
