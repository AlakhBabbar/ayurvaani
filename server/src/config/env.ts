import { z } from 'zod'

const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : undefined))

const schema = z.object({
  PORT: z.coerce.number().int().positive().default(4000),
  CLIENT_ORIGIN: z.string().default('http://localhost:5173'),
  FIREBASE_PROJECT_ID: optionalText,
  FIREBASE_SERVICE_ACCOUNT_PATH: optionalText,
  LLM_BASE_URL: optionalText,
  LLM_API_KEY: optionalText,
  LLM_MODEL: optionalText,
  SARVAM_API_KEY: optionalText,
  JWT_SECRET: optionalText,
})

const parsed = schema.parse(process.env)

export const env = {
  port: parsed.PORT,
  clientOrigin: parsed.CLIENT_ORIGIN,
  firebase: {
    projectId: parsed.FIREBASE_PROJECT_ID,
    serviceAccountPath: parsed.FIREBASE_SERVICE_ACCOUNT_PATH,
  },
  llm: {
    baseUrl: parsed.LLM_BASE_URL,
    apiKey: parsed.LLM_API_KEY,
    model: parsed.LLM_MODEL,
  },
  /** Speech and translation. Without the key the app runs in English with no voice. */
  sarvam: { apiKey: parsed.SARVAM_API_KEY },
  /** Signs the sign-in tokens. The server refuses to start without it. */
  auth: { jwtSecret: parsed.JWT_SECRET },
} as const
