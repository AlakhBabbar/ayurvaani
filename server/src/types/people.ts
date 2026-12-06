import type { ISODateString, LanguageCode } from './common'
import type { ComplaintId } from './intake'

export type Sex = 'female' | 'male' | 'other'

export interface Patient {
  id: string
  name: string
  /** Language picked on the welcome screen; reused on the next visit. */
  language: LanguageCode
  /** Filled in from the intake answers, so both start as null. */
  age: number | null
  sex: Sex | null
  visitCount: number
  createdAt: ISODateString
  updatedAt: ISODateString
}

/** The hospital's departments. A doctor picks every one they work in. */
export type DepartmentId =
  | 'kayachikitsa'
  | 'panchakarma'
  | 'shalya'
  | 'shalakya'
  | 'prasuti_stri_roga'
  | 'kaumarbhritya'
  | 'agada_tantra'
  | 'swasthavritta'

export type PatientGroup = 'children' | 'adults' | 'elderly' | 'pregnancy'

/** What a doctor tells us at sign-up. Used to pick the right doctor for each new patient. */
export interface DoctorProfile {
  /** At least one. */
  departments: DepartmentId[]
  /** Complaints this doctor most wants to see. May be empty. */
  focusAreas: ComplaintId[]
  /** Languages the doctor can talk to a patient in. At least one. */
  languages: LanguageCode[]
  /** Kinds of patient the doctor sees. At least one. */
  patientGroups: PatientGroup[]
  yearsOfExperience: number
  /** Degrees, e.g. "BAMS, MD (Kayachikitsa)". */
  qualification: string
  /** Whether emergency and urgent patients may be sent to this doctor. */
  seesEmergencies: boolean
}

export interface Doctor {
  id: string
  name: string
  email: string
  profile: DoctorProfile
  createdAt: ISODateString
  lastSeenAt: ISODateString
}

/** A signed-in doctor. Send `token` back as `Authorization: Bearer <token>`. */
export interface DoctorSession {
  doctor: Doctor
  token: string
}

/** A patient at the kiosk. Send `token` back as `Authorization: Bearer <token>`. */
export interface PatientSession {
  patient: Patient
  token: string
}
