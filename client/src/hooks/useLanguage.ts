import { use } from 'react'
import { LanguageContext, type LanguageContextValue } from '@/contexts/LanguageContext'

/** The current language, its details, and a setter. Needs LanguageProvider. */
export function useLanguage(): LanguageContextValue {
  const context = use(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}
