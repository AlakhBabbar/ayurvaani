/**
 * Request and response bodies for the HTTP API. All paths are under /api.
 * The web app keeps its own copy of these types; the two must describe the same JSON.
 *
 *   GET    /health                                  -> HealthResponse
 *   POST   /i18n/translate           TranslateBody       -> TranslationBundle
 *   GET    /intake/script/:lang                     -> IntakeScript
 *   POST   /patients                 CreatePatientBody   -> PatientSession
 *   GET    /patients/:patientId                     -> Patient
 *   POST   /auth/doctor/signup       DoctorSignupBody    -> DoctorSession
 *   POST   /auth/doctor/login        LoginBody           -> DoctorSession
 *   GET    /auth/doctor/me                          -> Doctor                    (doctor)
 *   POST   /visits                   CreateVisitBody     -> Visit
 *   GET    /visits?status&page&pageSize&mine        -> Paginated<VisitListItem>   (doctor)
 *   GET    /visits/counts                           -> VisitCounts               (doctor)
 *   GET    /visits/:visitId                         -> VisitDetail
 *   PUT    /visits/:visitId/answers/:questionId  SaveAnswerBody -> Answer
 *   POST   /visits/:visitId/follow-ups              -> FollowUpsResponse
 *   POST   /visits/:visitId/submit                  -> Visit
 *   PATCH  /visits/:visitId          UpdateVisitBody     -> Visit                (doctor)
 *   GET    /visits/:visitId/chat                    -> ChatState                 (patient)
 *   POST   /visits/:visitId/chat     SendChatBody        -> ChatTurn                  (patient)
 *   POST   /speech/tts               TextToSpeechBody    -> audio/mpeg bytes          (patient)
 *   POST   /speech/stt?language=xx   raw audio body      -> SpeechToTextResponse      (patient)
 *
 * Callers that are marked (patient) or (doctor), and every /visits and /patients/:id call, send
 * the token from their session as `Authorization: Bearer <token>`.
 * /speech/stt takes the recording itself as the body (Content-Type audio/webm or audio/wav,
 * at most 30 seconds); `language` is a LanguageCode, or "auto" to let the service detect it.
 *
 * Errors come back as ApiErrorBody with a matching HTTP status.
 */
import type { LanguageCode } from './common'
import type { AnswerValue, FollowUpQuestion } from './intake'
import type { DoctorProfile } from './people'
import type { QueueStatus } from './visit'

export interface HealthResponse {
  ok: true
  /** False when no AI key is configured: follow-ups are skipped and summaries are rule-built. */
  aiEnabled: boolean
  /** False when no speech key is configured: no read-aloud, no voice input, no translation. */
  speechEnabled: boolean
}

/** Ask for a group of English UI text in another language. */
export interface TranslateBody {
  lang: LanguageCode
  /** Name of the screen group, e.g. "entry". Translations are stored under it. */
  namespace: string
  /** key -> English text. */
  entries: Record<string, string>
}

export interface TranslationBundle {
  lang: LanguageCode
  namespace: string
  /** key -> text in `lang`. A key that could not be translated comes back in English. */
  entries: Record<string, string>
  /** False when at least one key came back in English because it could not be translated. */
  complete: boolean
}

export interface CreatePatientBody {
  name: string
  language: LanguageCode
}

export interface DoctorSignupBody {
  name: string
  email: string
  /** 8 to 72 characters. */
  password: string
  profile: DoctorProfile
}

export interface LoginBody {
  email: string
  password: string
}

export interface CreateVisitBody {
  patientId: string
  language: LanguageCode
  /** Must be true: a visit cannot start without consent. */
  consentAccepted: true
}

export interface SaveAnswerBody {
  value: AnswerValue
}

export interface FollowUpsResponse {
  questions: FollowUpQuestion[]
}

export interface VisitListQuery {
  status: QueueStatus
  page: number
  pageSize: number
  /** Only visits assigned to, or being seen by, the calling doctor. */
  mine: boolean
}

export interface UpdateVisitBody {
  /** waiting -> in_consultation claims the visit for the calling doctor. */
  status?: QueueStatus
  doctorNotes?: string
}
