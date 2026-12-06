import { useCallback, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { DEFAULT_LANGUAGE, getLanguage, isLanguageCode } from '@/constants/languages'
import { LanguageContext, type LanguageContextValue } from '@/contexts/LanguageContext'
import type { LanguageCode } from '@/types'
import { readStorage, writeStorage } from '@/utils/storage'

const LANGUAGE_KEY = 'ayurvaani.language'

function isStoredLanguage(value: unknown): value is LanguageCode {
  return typeof value === 'string' && isLanguageCode(value)
}

/** Holds the chosen language, stores it, and keeps <html lang> and <html dir> in step. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(
    () => readStorage(LANGUAGE_KEY, isStoredLanguage) ?? DEFAULT_LANGUAGE,
  )
  const info = getLanguage(language)

  useLayoutEffect(() => {
    document.documentElement.lang = info.tag
    document.documentElement.dir = info.dir
  }, [info])

  const setLanguage = useCallback((code: LanguageCode) => {
    writeStorage(LANGUAGE_KEY, code)
    setLanguageState(code)
  }, [])

  const value = useMemo<LanguageContextValue>(() => ({ language, info, setLanguage }), [language, info, setLanguage])

  return <LanguageContext value={value}>{children}</LanguageContext>
}
