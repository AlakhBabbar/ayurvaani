import type { Timestamp } from 'firebase-admin/firestore'
import type { DoctorProfile } from '../types'

/**
 * doctors/{doctorId} - the id is built from the lower-cased email (see doctorIdFromEmail),
 * so a second account with the same email lands on the same document and is refused.
 */
export interface DoctorDoc {
  name: string
  /** Trimmed and lower-cased. */
  email: string
  /** scrypt hash with its salt. Never leaves the server. */
  passwordHash: string
  profile: DoctorProfile
  createdAt: Timestamp
  lastSeenAt: Timestamp
}
