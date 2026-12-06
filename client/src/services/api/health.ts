import type { HealthResponse } from '@/types'
import { request } from './request'

/** GET /health: is the API up, and is AI turned on. */
export function getHealth(): Promise<HealthResponse> {
  return request<HealthResponse>('/health')
}
