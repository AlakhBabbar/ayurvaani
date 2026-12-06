import type { TranslateBody, TranslationBundle } from '@/types'
import { request } from './request'

/** POST /i18n/translate: one namespace of English screen text in another language. */
export function translate(body: TranslateBody): Promise<TranslationBundle> {
  return request<TranslationBundle>('/i18n/translate', { method: 'POST', body })
}
