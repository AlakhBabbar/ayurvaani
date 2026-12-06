/**
 * Try Sarvam's translation by hand. Nothing here is used by the app.
 *
 *   npm run sarvam:translate                              type sentences one after another
 *   npm run sarvam:translate -- "Do you have a fever?"    one sentence, every language
 *   npm run sarvam:translate -- "Do you have a fever?" te ta    only Telugu and Tamil
 */
import { createInterface } from 'node:readline'
import { LANGUAGES, SOURCE_LANGUAGE, sarvamTag, type LanguageInfo } from '../constants/languages'
import { isSarvamConfigured, sarvam } from '../services/sarvam/client'

/** The model the app uses for screen text. */
const MODEL = 'sarvam-translate:v1'

if (!isSarvamConfigured()) {
  console.error('SARVAM_API_KEY is not set. Add it to .env.')
  process.exit(1)
}

const [text, ...codes] = process.argv.slice(2)
const targets = LANGUAGES.filter(
  (language) =>
    language.code !== SOURCE_LANGUAGE && (codes.length === 0 || codes.includes(language.code)),
)
if (targets.length === 0) {
  const known = LANGUAGES.map((language) => language.code).join(', ')
  console.error(`No language matches "${codes.join(' ')}". Use any of: ${known}`)
  process.exit(1)
}

async function translate(input: string, language: LanguageInfo): Promise<string> {
  try {
    const response = await sarvam().text.translate({
      input,
      source_language_code: 'en-IN',
      target_language_code: sarvamTag(language.code),
      model: MODEL,
    })
    return response.translated_text
  } catch (error) {
    return `(failed: ${error instanceof Error ? error.message : String(error)})`
  }
}

async function show(input: string): Promise<void> {
  console.log(`\nEnglish     ${input}`)
  for (const language of targets) {
    console.log(`${language.englishName.padEnd(11)} ${await translate(input, language)}`)
  }
}

if (text) {
  await show(text)
} else {
  const lines = createInterface({ input: process.stdin })
  console.log('Type English text and press Enter. Leave it empty to stop.')
  for await (const line of lines) {
    if (!line.trim()) break
    await show(line.trim())
  }
  lines.close()
}
