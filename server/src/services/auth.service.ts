import { createHash } from 'node:crypto'
import {
  createDoctor,
  getDoctor,
  getDoctorDoc,
  markDoctorSeen,
} from '../repositories/doctors.repo'
import { toDoctor } from '../repositories/mappers'
import type { Doctor, DoctorSession, DoctorSignupBody, LoginBody } from '../types'
import { unauthorized } from '../utils/errors'
import { hashPassword, verifyPassword } from '../utils/password'
import { now } from '../utils/time'
import { signToken } from '../utils/tokens'

const WRONG_LOGIN = 'Email or password is wrong.'

/** Checked against when the email is unknown, so a wrong email takes as long as a wrong password. */
const unknownEmailHash = hashPassword('no account has this password')

/**
 * The doctor's document id: a hash of the lower-cased email. Equal emails give equal ids, so
 * uniqueness needs no query, and the email itself never shows up in a visit's doctorId.
 */
export function doctorIdFromEmail(email: string): string {
  return createHash('sha256').update(email).digest('hex').slice(0, 32)
}

/** Creates a doctor account and signs it in. The body is already validated and normalised. */
export async function signUpDoctor(body: DoctorSignupBody): Promise<DoctorSession> {
  const at = now()
  const doctor = await createDoctor(doctorIdFromEmail(body.email), {
    name: body.name,
    email: body.email,
    passwordHash: await hashPassword(body.password),
    profile: body.profile,
    createdAt: at,
    lastSeenAt: at,
  })
  return { doctor, token: signToken({ role: 'doctor', id: doctor.id }) }
}

/** Signs a doctor in. A wrong email and a wrong password get the same answer. */
export async function logInDoctor(body: LoginBody): Promise<DoctorSession> {
  const id = doctorIdFromEmail(body.email)
  const doc = await getDoctorDoc(id)
  // Records from the old name-only sign-in have no password and can never sign in.
  const matches = doc?.passwordHash
    ? await verifyPassword(body.password, doc.passwordHash)
    : await verifyPassword(body.password, await unknownEmailHash).then(() => false)
  if (!doc || !matches) throw unauthorized(WRONG_LOGIN)

  const at = now()
  await markDoctorSeen(id)
  const doctor = toDoctor(id, { ...doc, lastSeenAt: at })
  return { doctor, token: signToken({ role: 'doctor', id }) }
}

/** The signed-in doctor's own account. */
export async function getSignedInDoctor(doctorId: string): Promise<Doctor> {
  const doctor = await getDoctor(doctorId)
  if (!doctor) throw unauthorized()
  return doctor
}
