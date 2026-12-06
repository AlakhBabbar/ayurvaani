import {
  EXPERIENCE_MAX_YEARS,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  QUALIFICATION_MAX_LENGTH,
} from '@/constants/doctorProfile'
import type { DoctorAuthStringKey } from '@/i18n/en/doctorAuth'
import type { ComplaintId, DepartmentId, DoctorSignupBody, LanguageCode, PatientGroup } from '@/types'

/** What the sign-up form holds while the doctor fills it in. */
export interface SignUpDraft {
  name: string
  email: string
  password: string
  departments: DepartmentId[]
  focusAreas: ComplaintId[]
  languages: LanguageCode[]
  patientGroups: PatientGroup[]
  /** As typed; turned into a number on submit. */
  yearsOfExperience: string
  qualification: string
  seesEmergencies: boolean
}

export type SignUpField = keyof SignUpDraft

/** Changes one field of the sign-up draft. */
export type SetSignUpField = <F extends SignUpField>(field: F, value: SignUpDraft[F]) => void

/** Field -> text key of its problem. Empty when the form is fine. */
export type FormErrors<F extends string> = Partial<Record<F, DoctorAuthStringKey>>

export const EMPTY_SIGN_UP: SignUpDraft = {
  name: '',
  email: '',
  password: '',
  departments: [],
  focusAreas: [],
  languages: [],
  patientGroups: [],
  yearsOfExperience: '',
  qualification: '',
  seesEmergencies: false,
}

// Kept simple: shape check only, the server has the final say on whether an email is real.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function emailError(email: string): DoctorAuthStringKey | undefined {
  if (!email.trim()) return 'error.emailRequired'
  return EMAIL_PATTERN.test(email.trim()) ? undefined : 'error.emailInvalid'
}

/** Problems with the sign-in fields. */
export function validateSignIn(email: string, password: string): FormErrors<'email' | 'password'> {
  return { email: emailError(email), password: password ? undefined : 'error.passwordRequired' }
}

/** Problems with the sign-up fields, checked the same way the server checks them. */
export function validateSignUp(draft: SignUpDraft): FormErrors<SignUpField> {
  const years = draft.yearsOfExperience.trim()
  const qualification = draft.qualification.trim()
  const passwordOk =
    draft.password.length >= PASSWORD_MIN_LENGTH && draft.password.length <= PASSWORD_MAX_LENGTH
  return {
    name: draft.name.trim() ? undefined : 'error.nameRequired',
    email: emailError(draft.email),
    password: !draft.password ? 'error.passwordRequired' : passwordOk ? undefined : 'error.passwordLength',
    departments: draft.departments.length ? undefined : 'error.pickOne',
    languages: draft.languages.length ? undefined : 'error.pickOne',
    patientGroups: draft.patientGroups.length ? undefined : 'error.pickOne',
    yearsOfExperience:
      /^\d+$/.test(years) && Number(years) <= EXPERIENCE_MAX_YEARS ? undefined : 'error.years',
    qualification:
      qualification && qualification.length <= QUALIFICATION_MAX_LENGTH ? undefined : 'error.qualification',
  }
}

/** True when no field has a problem. */
export function isValid<F extends string>(errors: FormErrors<F>): boolean {
  return Object.values(errors).every((error) => error === undefined)
}

/** The request body for POST /auth/doctor/signup. */
export function toSignupBody(draft: SignUpDraft): DoctorSignupBody {
  return {
    name: draft.name.trim(),
    email: draft.email.trim(),
    password: draft.password,
    profile: {
      departments: draft.departments,
      focusAreas: draft.focusAreas,
      languages: draft.languages,
      patientGroups: draft.patientGroups,
      yearsOfExperience: Number(draft.yearsOfExperience.trim()),
      qualification: draft.qualification.trim(),
      seesEmergencies: draft.seesEmergencies,
    },
  }
}
