import type { LanguageCode, TextDirection } from '@/types'

export type ScriptId =
  | 'latin'
  | 'devanagari'
  | 'bengali'
  | 'telugu'
  | 'tamil'
  | 'gujarati'
  | 'kannada'
  | 'malayalam'
  | 'gurmukhi'
  | 'odia'

export interface LanguageInfo {
  code: LanguageCode
  englishName: string
  /** The language's own name, in its own script. */
  nativeName: string
  dir: TextDirection
  /** Writing system, used to pick the right font. */
  script: ScriptId
  /** BCP 47 tag for the page's `lang` attribute. Differs from `code` only for Odia ("or"). */
  tag: string
}

/** Listed in the order shown on the welcome screen. */
export const LANGUAGES: readonly LanguageInfo[] = [
  { code: 'hi', englishName: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr', script: 'devanagari', tag: 'hi' },
  { code: 'en', englishName: 'English', nativeName: 'English', dir: 'ltr', script: 'latin', tag: 'en' },
  { code: 'bn', englishName: 'Bengali', nativeName: 'বাংলা', dir: 'ltr', script: 'bengali', tag: 'bn' },
  { code: 'mr', englishName: 'Marathi', nativeName: 'मराठी', dir: 'ltr', script: 'devanagari', tag: 'mr' },
  { code: 'te', englishName: 'Telugu', nativeName: 'తెలుగు', dir: 'ltr', script: 'telugu', tag: 'te' },
  { code: 'ta', englishName: 'Tamil', nativeName: 'தமிழ்', dir: 'ltr', script: 'tamil', tag: 'ta' },
  { code: 'gu', englishName: 'Gujarati', nativeName: 'ગુજરાતી', dir: 'ltr', script: 'gujarati', tag: 'gu' },
  { code: 'kn', englishName: 'Kannada', nativeName: 'ಕನ್ನಡ', dir: 'ltr', script: 'kannada', tag: 'kn' },
  { code: 'ml', englishName: 'Malayalam', nativeName: 'മലയാളം', dir: 'ltr', script: 'malayalam', tag: 'ml' },
  { code: 'pa', englishName: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', dir: 'ltr', script: 'gurmukhi', tag: 'pa' },
  { code: 'od', englishName: 'Odia', nativeName: 'ଓଡ଼ିଆ', dir: 'ltr', script: 'odia', tag: 'or' },
]

export const LANGUAGE_CODES: readonly LanguageCode[] = LANGUAGES.map((language) => language.code)

export const DEFAULT_LANGUAGE: LanguageCode = 'en'

export function isLanguageCode(value: string): value is LanguageCode {
  return LANGUAGES.some((language) => language.code === value)
}

export function getLanguage(code: LanguageCode): LanguageInfo {
  const language = LANGUAGES.find((entry) => entry.code === code)
  if (!language) throw new Error(`Unknown language: ${code}`)
  return language
}
