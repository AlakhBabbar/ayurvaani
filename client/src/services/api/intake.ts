import type { IntakeScript, LanguageCode } from '@/types'
import { request } from './request'

/** GET /intake/script/:lang: the whole question script in one language. */
export function getIntakeScript(lang: LanguageCode): Promise<IntakeScript> {
  return request<IntakeScript>(`/intake/script/${encodeURIComponent(lang)}`)
}
