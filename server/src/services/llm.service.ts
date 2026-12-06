import { z } from 'zod'
import { env } from '../config/env'

const REQUEST_TIMEOUT_MS = 20_000
const DEFAULT_MAX_TOKENS = 800

/** True when an AI service is configured. Callers must have a non-AI path for when it is not. */
export function isLlmConfigured(): boolean {
  return Boolean(env.llm.baseUrl && env.llm.apiKey && env.llm.model)
}

export interface ChatJsonOptions<T> {
  system: string
  user: string
  schema: z.ZodType<T>
  maxTokens?: number
}

const completionSchema = z.object({
  choices: z
    .array(z.object({ message: z.object({ content: z.string() }) }))
    .min(1),
})

/** Removes a Markdown code fence that some models put around JSON. */
function stripCodeFence(text: string): string {
  const trimmed = text.trim()
  const match = /^```[a-zA-Z]*\s*([\s\S]*?)\s*```$/.exec(trimmed)
  return match ? match[1] : trimmed
}

/** The AI service is out of quota for now. Thrown as is by chatJson so callers can tell it apart. */
export class LlmRateLimitError extends Error {
  constructor() {
    super('AI request failed: the AI service is busy (rate limited)')
    this.name = 'LlmRateLimitError'
  }
}

/** A short wait is worth one retry; a long one is the caller's problem. */
const MAX_RETRY_WAIT_SECONDS = 5

async function requestJson<T>(options: ChatJsonOptions<T>, retried = false): Promise<T> {
  const { baseUrl, apiKey, model } = env.llm
  if (!baseUrl || !apiKey || !model) throw new Error('AI service is not configured')

  const response = await fetch(`${baseUrl.replace(/\/+$/, '')}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: options.system },
        { role: 'user', content: options.user },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.2,
      max_tokens: options.maxTokens ?? DEFAULT_MAX_TOKENS,
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })
  if (response.status === 429) {
    const wait = Number(response.headers.get('retry-after') ?? Number.NaN)
    if (retried || !Number.isFinite(wait) || wait > MAX_RETRY_WAIT_SECONDS) {
      throw new LlmRateLimitError()
    }
    await new Promise((resolve) => setTimeout(resolve, Math.max(wait, 0) * 1000))
    return requestJson(options, true)
  }
  if (!response.ok) throw new Error(`AI service answered with status ${response.status}`)

  const completion = completionSchema.safeParse(await response.json())
  if (!completion.success) throw new Error('AI service sent an unexpected response shape')

  const content: unknown = JSON.parse(stripCodeFence(completion.data.choices[0].message.content))
  const result = options.schema.safeParse(content)
  if (!result.success) throw new Error(`AI reply did not match the schema: ${result.error.message}`)
  return result.data
}

/**
 * Sends one system and one user message to a chat-completions compatible endpoint
 * and returns the reply parsed as JSON and validated with the schema. Throws a plain Error
 * on any failure (not configured, network, timeout, bad status, bad JSON, schema mismatch),
 * or an LlmRateLimitError when the service is out of quota (after one retry on a short wait).
 */
export async function chatJson<T>(options: ChatJsonOptions<T>): Promise<T> {
  try {
    return await requestJson(options)
  } catch (error) {
    if (error instanceof LlmRateLimitError) throw error
    const message = error instanceof Error ? error.message : String(error)
    throw new Error(`AI request failed: ${message}`, { cause: error })
  }
}
