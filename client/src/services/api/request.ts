import type { ActorRole, ApiErrorBody, ApiErrorCode } from '@/types'

/** Who is calling the API. The token is sent as `Authorization: Bearer <token>`. */
export interface Actor {
  role: ActorRole
  id: string
  token: string
}

let onUnauthorized: (role: ActorRole) => void = () => {}

/**
 * Sets what happens when the server answers 401 to a signed-in call: the sign-in ran out.
 * SessionProvider uses it to clear that role's session, so the route guard sends them to the start.
 */
export function setUnauthorizedHandler(handler: (role: ActorRole) => void): void {
  onUnauthorized = handler
}

/** The server answered with an error status. `code` and `fields` come from its ApiErrorBody. */
export class ApiError extends Error {
  readonly status: number
  readonly code: ApiErrorCode
  readonly fields: Record<string, string>

  constructor(status: number, code: ApiErrorCode, message: string, fields: Record<string, string> = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fields = fields
  }
}

/** The request never reached the server (offline, DNS, connection dropped). */
export class NetworkError extends Error {
  constructor() {
    super('Network request failed')
    this.name = 'NetworkError'
  }
}

/** True for errors that mean "no connection", so screens can show the offline message. */
export function isNetworkError(error: unknown): error is NetworkError {
  return error instanceof NetworkError
}

/** True for an ApiError, optionally with the given HTTP status. */
export function isApiError(error: unknown, status?: number): error is ApiError {
  return error instanceof ApiError && (status === undefined || error.status === status)
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  /** A Blob is sent as it is, with its own content type. Anything else is sent as JSON. */
  body?: unknown
  actor?: Actor
  /** 'blob' resolves with the response body as a Blob instead of parsed JSON. Defaults to 'json'. */
  responseType?: 'json' | 'blob'
  /** Added to the path as a query string. */
  query?: Record<string, string | number | boolean>
  signal?: AbortSignal
}

const API_BASE = '/api'

/** Calls the API at `path` (relative to /api) and returns the parsed JSON body (or a Blob, see `responseType`). */
export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, actor, query, signal, responseType = 'json' } = options
  const isBlob = body instanceof Blob
  const headers = new Headers({ Accept: responseType === 'json' ? 'application/json' : '*/*' })
  // fetch sends a Blob with its own type as Content-Type.
  if (body !== undefined && !isBlob) headers.set('Content-Type', 'application/json')
  if (actor) headers.set('Authorization', `Bearer ${actor.token}`)

  let response: Response
  try {
    response = await fetch(`${API_BASE}${path}${toQueryString(query)}`, {
      method,
      headers,
      body: body === undefined || isBlob ? body : JSON.stringify(body),
      signal,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    throw new NetworkError()
  }

  if (!response.ok) {
    if (response.status === 401 && actor) onUnauthorized(actor.role)
    throw toApiError(response.status, await readJson(response))
  }
  if (responseType === 'blob') return (await response.blob()) as T
  const payload = await readJson(response)
  // The server and this app share the type contract in src/types, so the body is trusted here.
  return payload as T
}

function toQueryString(query: RequestOptions['query']): string {
  if (!query) return ''
  const params = new URLSearchParams()
  Object.entries(query).forEach(([key, value]) => params.set(key, String(value)))
  const text = params.toString()
  return text ? `?${text}` : ''
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

function toApiError(status: number, payload: unknown): ApiError {
  if (isApiErrorBody(payload)) {
    const { code, message, fields } = payload.error
    return new ApiError(status, code, message, fields)
  }
  return new ApiError(status, status >= 500 ? 'internal_error' : 'validation_error', `Request failed with status ${status}`)
}

function isApiErrorBody(value: unknown): value is ApiErrorBody {
  if (typeof value !== 'object' || value === null || !('error' in value)) return false
  const { error } = value
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof error.code === 'string' &&
    'message' in error &&
    typeof error.message === 'string'
  )
}
