import { createApp } from './app'
import { env } from './config/env'
import { isDbConfigured } from './config/firebase'

const MIN_SECRET_LENGTH = 32

if ((env.auth.jwtSecret?.length ?? 0) < MIN_SECRET_LENGTH) {
  console.error(
    `JWT_SECRET is missing or shorter than ${MIN_SECRET_LENGTH} characters. ` +
      'Set it in .env to a long random text, then start the server again.',
  )
  process.exit(1)
}

createApp().listen(env.port, () => {
  console.log(`API ready on http://localhost:${env.port}/api`)
  if (!isDbConfigured()) {
    console.warn(
      'WARNING: the database is not set up. Nothing can be saved until FIREBASE_PROJECT_ID, ' +
        'FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY are set in .env.',
    )
  }
})
