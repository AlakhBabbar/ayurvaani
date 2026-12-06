import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore, type Firestore } from 'firebase-admin/firestore'
import { unavailable } from '../utils/errors'
import { env } from './env'

let firestore: Firestore | undefined

/** True when all three Firebase values are in .env. */
export function isDbConfigured(): boolean {
  const { projectId, clientEmail, privateKey } = env.firebase
  return Boolean(projectId && clientEmail && privateKey)
}

/**
 * The database. It is opened on first use, so the server can start (and answer requests
 * that need no data) before the Firebase values have been set.
 */
export function getDb(): Firestore {
  if (firestore) return firestore
  if (!isDbConfigured()) {
    throw unavailable(
      'The database is not set up yet. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and ' +
        'FIREBASE_PRIVATE_KEY in the server .env file.',
    )
  }
  let credential
  try {
    credential = cert(env.firebase)
  } catch (error) {
    // A cut-off or badly pasted key. Say so instead of a bare 500.
    console.error('FIREBASE_PRIVATE_KEY could not be read.', error)
    throw unavailable(
      'FIREBASE_PRIVATE_KEY in the server .env file is not a valid key. Paste the whole value ' +
        'on one line, inside double quotes.',
    )
  }
  const app = getApps()[0] ?? initializeApp({ projectId: env.firebase.projectId, credential })
  firestore = getFirestore(app)
  firestore.settings({ ignoreUndefinedProperties: true })
  return firestore
}
