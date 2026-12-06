import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore, type Firestore } from 'firebase-admin/firestore'
import { unavailable } from '../utils/errors'
import { env } from './env'

let firestore: Firestore | undefined

/**
 * The database. It is opened on first use, so the server can start (and answer requests
 * that need no data) before a service-account key has been set.
 */
export function getDb(): Firestore {
  if (firestore) return firestore
  const { projectId, serviceAccountPath } = env.firebase
  if (!serviceAccountPath) {
    throw unavailable(
      'The database is not set up yet. Set FIREBASE_SERVICE_ACCOUNT_PATH in the server .env file.',
    )
  }
  const app = getApps()[0] ?? initializeApp({ projectId, credential: cert(serviceAccountPath) })
  firestore = getFirestore(app)
  firestore.settings({ ignoreUndefinedProperties: true })
  return firestore
}
