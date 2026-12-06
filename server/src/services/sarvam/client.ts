import { SarvamAIClient, SarvamAIError } from 'sarvamai'
import { env } from '../../config/env'

/** Short requests: a patient is waiting on every one of them. */
const TIMEOUT_SECONDS = 20
/** One retry on a timeout, 429 or 5xx; more would leave the patient waiting too long. */
const MAX_RETRIES = 1

let client: SarvamAIClient | null = null

/** True when a speech key is configured. Callers must have a path for when it is not. */
export function isSarvamConfigured(): boolean {
  return Boolean(env.sarvam.apiKey)
}

/** The one shared client, made on first use. Throws when no key is configured. */
export function sarvam(): SarvamAIClient {
  const apiKey = env.sarvam.apiKey
  if (!apiKey) throw new Error('Sarvam is not configured')
  client ??= new SarvamAIClient({
    apiSubscriptionKey: apiKey,
    timeoutInSeconds: TIMEOUT_SECONDS,
    maxRetries: MAX_RETRIES,
  })
  return client
}

/** A one-line reason for the server log. Holds the status code only, never the upstream body. */
export function describeSarvamError(error: unknown): string {
  if (error instanceof SarvamAIError) return `status ${error.statusCode ?? 'none'}`
  return error instanceof Error ? error.name : 'unknown error'
}
