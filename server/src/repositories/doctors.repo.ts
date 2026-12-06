import type { DoctorDoc } from '../models/doctor.model'
import { doctorsCol } from '../models/collections'
import type { Doctor } from '../types'
import { AppError } from '../utils/errors'
import { now } from '../utils/time'
import { toDoctor } from './mappers'

/** Firestore's ALREADY_EXISTS error code. */
const ALREADY_EXISTS = 6

export async function getDoctor(doctorId: string): Promise<Doctor | null> {
  const snapshot = await doctorsCol().doc(doctorId).get()
  const data = snapshot.data()
  return data ? toDoctor(snapshot.id, data) : null
}

/** The stored document, password hash included. Only the sign-in code may use it. */
export async function getDoctorDoc(doctorId: string): Promise<DoctorDoc | null> {
  return (await doctorsCol().doc(doctorId).get()).data() ?? null
}

/** Creates the account; answers 409 when a doctor with this id (email) already exists. */
export async function createDoctor(doctorId: string, data: DoctorDoc): Promise<Doctor> {
  try {
    await doctorsCol().doc(doctorId).create(data)
  } catch (error) {
    const exists = typeof error === 'object' && error !== null && 'code' in error
    if (!exists || error.code !== ALREADY_EXISTS) throw error
    throw new AppError('conflict', 'An account with this email already exists.', {
      email: 'This email is already registered.',
    })
  }
  return toDoctor(doctorId, data)
}

export async function markDoctorSeen(doctorId: string): Promise<void> {
  await doctorsCol().doc(doctorId).update({ lastSeenAt: now() })
}

/** Every doctor with an account. Records from the old name-only sign-in have no profile and are skipped. */
// Kept simple: reads the whole collection on each assignment; fine for one hospital, cache it if doctors grow to hundreds.
export async function listDoctors(): Promise<Doctor[]> {
  const snapshot = await doctorsCol().get()
  return snapshot.docs
    .filter((doc) => Boolean(doc.data().profile))
    .map((doc) => toDoctor(doc.id, doc.data()))
}
