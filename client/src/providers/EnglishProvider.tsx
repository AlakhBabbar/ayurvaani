import { useEffect, type ReactNode } from 'react'
import { getLanguage } from '@/constants/languages'
import { LanguageContext, type LanguageContextValue } from '@/contexts/LanguageContext'

const ENGLISH: LanguageContextValue = {
  language: 'en',
  info: getLanguage('en'),
  setLanguage: () => {},
}

/**
 * Keeps the doctor's screens in English, whatever language the last patient chose on this
 * device. The patient's choice is left stored and comes back when these screens are left.
 */
export function EnglishProvider({ children }: { children: ReactNode }) {
  // A passive effect, so it runs after LanguageProvider's layout effect and wins on first load.
  useEffect(() => {
    const root = document.documentElement
    const previous = { lang: root.lang, dir: root.dir }
    root.lang = ENGLISH.info.code
    root.dir = ENGLISH.info.dir
    return () => {
      root.lang = previous.lang
      root.dir = previous.dir
    }
  }, [])

  return <LanguageContext value={ENGLISH}>{children}</LanguageContext>
}
