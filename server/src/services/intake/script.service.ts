import { createHash } from 'node:crypto'
import { INTAKE_TRANSLATION_NAMESPACE } from '../../constants/app'
import { INTAKE_SCRIPT } from '../../content/intake/script'
import { intakeStrings, type IntakeStringKey } from '../../content/intake/strings'
import type { IntakeQuestion, IntakeScript, LanguageCode } from '../../types'
import { translateEntries } from '../translation/translation.service'

/** Changes whenever a question, an option or an English text changes. */
const SCRIPT_VERSION = createHash('sha256')
  .update(JSON.stringify({ script: INTAKE_SCRIPT, strings: intakeStrings }))
  .digest('hex')
  .slice(0, 12)

/** The whole question script with its text in the given language. */
export async function getLocalizedScript(lang: LanguageCode): Promise<IntakeScript> {
  const { entries: translated } = await translateEntries(
    lang,
    INTAKE_TRANSLATION_NAMESPACE,
    intakeStrings,
  )
  const text = (key: IntakeStringKey): string => translated[key] ?? intakeStrings[key]

  const questions = INTAKE_SCRIPT.map((question): IntakeQuestion => {
    const { promptKey, hintKey, options, ...rest } = question
    return {
      ...rest,
      prompt: text(promptKey),
      ...(hintKey && { hint: text(hintKey) }),
      ...(options && {
        options: options.map(({ labelKey, ...option }) => ({ ...option, label: text(labelKey) })),
      }),
    }
  })

  return { lang, version: SCRIPT_VERSION, questions }
}
