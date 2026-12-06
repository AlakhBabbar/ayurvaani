import { createContext } from 'react'
import type { LanguageInfo } from '@/constants/languages'
import type { LanguageCode } from '@/types'

/** What useLanguage returns. */
export interface LanguageContextValue {
  language: LanguageCode
  info: LanguageInfo
  setLanguage(code: LanguageCode): void
}

/** Holds the patient's chosen language. Provided by LanguageProvider. */
export const LanguageContext = createContext<LanguageContextValue | null>(null)
