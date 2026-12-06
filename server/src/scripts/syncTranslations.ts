import { INTAKE_TRANSLATION_NAMESPACE } from '../constants/app'
import { LANGUAGE_CODES, SOURCE_LANGUAGE } from '../constants/languages'
import { intakeStrings } from '../content/intake/strings'
import { getBundleEntries } from '../repositories/translations.repo'
import { planReuse } from '../services/translation/reuse'
import { translateEntries } from '../services/translation/translation.service'

/**
 * Fills the stored intake translations for every language, so the first patient does not wait.
 * Run with `npm run i18n:sync`. Exits non-zero when the database cannot be reached.
 */
async function main() {
  const entries: Record<string, string> = { ...intakeStrings }
  const total = Object.keys(entries).length

  for (const lang of LANGUAGE_CODES) {
    if (lang === SOURCE_LANGUAGE) continue
    await translateEntries(lang, INTAKE_TRANSLATION_NAMESPACE, entries)
    const stored = await getBundleEntries(lang, INTAKE_TRANSLATION_NAMESPACE)
    const held = Object.keys(planReuse(entries, stored).reused).length
    console.log(`${lang}: ${held} of ${total} strings stored`)
  }
}

main().then(
  () => process.exit(0),
  (error: unknown) => {
    console.error('Translation sync failed:', error)
    process.exit(1)
  },
)
