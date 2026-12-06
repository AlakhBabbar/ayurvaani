import { LANGUAGES } from '../../constants/languages'
import { intakeStrings } from '../../content/intake/strings'
import type {
  ComplaintId,
  Doctor,
  LanguageCode,
  PatientGroup,
  VisitPriority,
} from '../../types'

/** The facts about a visit that decide which doctor fits. */
export interface AssignmentCase {
  complaintId: ComplaintId | null
  language: LanguageCode
  age: number | null
  priority: VisitPriority
}

export interface RankedDoctor {
  doctor: Doctor
  score: number
  /** Waiting patients already assigned to this doctor. */
  waiting: number
  speaksLanguage: boolean
  seesComplaint: boolean
  seesAgeGroup: boolean
}

/** Talking to the patient matters most; the complaint and the age group count less. */
const WEIGHTS = { language: 3, complaint: 2, ageGroup: 2 }

/** Under 16 children, 60 and over elderly, otherwise adults. Unknown age matches no group. */
export function patientGroupForAge(age: number | null): PatientGroup | null {
  if (age === null) return null
  if (age < 16) return 'children'
  return age >= 60 ? 'elderly' : 'adults'
}

/**
 * Scores every doctor against the case, best first. Emergency and urgent cases skip doctors who
 * do not see emergencies, unless that leaves nobody. Ties go to the doctor with fewer waiting
 * patients, then to the more experienced one. Empty when there are no doctors.
 */
export function rankDoctors(
  doctors: readonly Doctor[],
  visitCase: AssignmentCase,
  waitingByDoctor: ReadonlyMap<string, number>,
): RankedDoctor[] {
  const emergencyReady = doctors.filter((doctor) => doctor.profile.seesEmergencies)
  const pool =
    visitCase.priority !== 'routine' && emergencyReady.length > 0 ? emergencyReady : doctors
  const group = patientGroupForAge(visitCase.age)

  return pool
    .map((doctor): RankedDoctor => {
      const { profile } = doctor
      const speaksLanguage = profile.languages.includes(visitCase.language)
      const seesComplaint =
        visitCase.complaintId !== null && profile.focusAreas.includes(visitCase.complaintId)
      const seesAgeGroup = group !== null && profile.patientGroups.includes(group)
      const score =
        (speaksLanguage ? WEIGHTS.language : 0) +
        (seesComplaint ? WEIGHTS.complaint : 0) +
        (seesAgeGroup ? WEIGHTS.ageGroup : 0)
      const waiting = waitingByDoctor.get(doctor.id) ?? 0
      return { doctor, score, waiting, speaksLanguage, seesComplaint, seesAgeGroup }
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.waiting - b.waiting ||
        b.doctor.profile.yearsOfExperience - a.doctor.profile.yearsOfExperience,
    )
}

/** English name of a complaint for a sentence, e.g. "joint or back pain". */
export function complaintName(complaintId: ComplaintId): string {
  return complaintId === 'other' ? 'general' : intakeStrings[`complaint.main.${complaintId}`].toLowerCase()
}

/** English name of a language; falls back to the code for one missing from the list. */
export function languageName(code: LanguageCode): string {
  return LANGUAGES.find((language) => language.code === code)?.englishName ?? code
}

/** One English line on why the rules picked this doctor, e.g. "Sees fever cases and speaks Hindi." */
export function ruleReason(ranked: RankedDoctor, visitCase: AssignmentCase): string {
  const parts: string[] = []
  if (ranked.seesComplaint && visitCase.complaintId) {
    parts.push(`sees ${complaintName(visitCase.complaintId)} cases`)
  }
  if (ranked.speaksLanguage) parts.push(`speaks ${languageName(visitCase.language)}`)
  const group = patientGroupForAge(visitCase.age)
  if (ranked.seesAgeGroup && group) parts.push(`sees ${group}`)
  if (parts.length === 0) return 'Best available doctor for this patient right now.'
  const sentence =
    parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`
  return `${sentence[0].toUpperCase()}${sentence.slice(1)}.`
}
