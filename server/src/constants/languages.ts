import type { LanguageCode } from '../types'

export interface LanguageInfo {
  code: LanguageCode
  englishName: string
  /** The language's own name, in its own script. */
  nativeName: string
}

export const LANGUAGES: readonly LanguageInfo[] = [
  { code: 'hi', englishName: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'en', englishName: 'English', nativeName: 'English' },
  { code: 'bn', englishName: 'Bengali', nativeName: 'বাংলা' },
  { code: 'mr', englishName: 'Marathi', nativeName: 'मराठी' },
  { code: 'te', englishName: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'ta', englishName: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'gu', englishName: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn', englishName: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', englishName: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa', englishName: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'od', englishName: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
]

export const LANGUAGE_CODES = LANGUAGES.map((language) => language.code) as [
  LanguageCode,
  ...LanguageCode[],
]

export const SOURCE_LANGUAGE: LanguageCode = 'en'

/** The speech service's tag for a language: always the code plus "-IN". */
export function sarvamTag(code: LanguageCode): `${LanguageCode}-IN` {
  return `${code}-IN`
}

/** The app's language for a speech service tag such as "hi-IN", or null when the app has none. */
export function fromSarvamTag(tag: string | null | undefined): LanguageCode | null {
  return LANGUAGE_CODES.find((code) => `${code}-IN` === tag) ?? null
}

export function getLanguage(code: LanguageCode): LanguageInfo {
  const language = LANGUAGES.find((entry) => entry.code === code)
  if (!language) throw new Error(`Unknown language: ${code}`)
  return language
}
