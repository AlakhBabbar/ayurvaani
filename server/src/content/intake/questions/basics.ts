import type { ScriptQuestion } from '../../../types/intakeScript'
import { QUESTION_IDS } from '../ids'

export const age = {
  id: QUESTION_IDS.age,
  section: 'basics',
  kind: 'number',
  promptKey: 'basics.age.prompt',
  hintKey: 'basics.age.hint',
  min: 0,
  max: 120,
  required: true,
} as const satisfies ScriptQuestion

/** Option ids are exactly the Sex values. */
export const sex = {
  id: QUESTION_IDS.sex,
  section: 'basics',
  kind: 'single',
  promptKey: 'basics.sex.prompt',
  options: [
    { id: 'female', labelKey: 'basics.sex.female', icon: 'GenderFemale' },
    { id: 'male', labelKey: 'basics.sex.male', icon: 'GenderMale' },
    { id: 'other', labelKey: 'basics.sex.other', icon: 'GenderIntersex' },
  ],
  required: true,
} as const satisfies ScriptQuestion

export const BASICS_QUESTIONS: readonly ScriptQuestion[] = [age, sex]
