import type { ScriptQuestion } from '../../../types/intakeScript'
import { QUESTION_IDS } from '../ids'
import { NONE_OPTION, YES_NO_NOT_SURE, showIf } from './shared'

export const conditions = {
  id: 'history.conditions',
  section: 'history',
  kind: 'multi',
  promptKey: 'history.conditions.prompt',
  hintKey: 'history.conditions.hint',
  options: [
    { id: 'diabetes', labelKey: 'history.conditions.diabetes', icon: 'Drop' },
    { id: 'high_bp', labelKey: 'history.conditions.high_bp', icon: 'Gauge' },
    { id: 'heart', labelKey: 'history.conditions.heart', icon: 'Heart' },
    { id: 'lung', labelKey: 'history.conditions.lung', icon: 'Wind' },
    { id: 'kidney', labelKey: 'history.conditions.kidney' },
    NONE_OPTION,
  ],
  required: false,
} as const satisfies ScriptQuestion

export const medicines = {
  id: 'history.medicines',
  section: 'history',
  kind: 'single',
  promptKey: 'history.medicines.prompt',
  options: YES_NO_NOT_SURE,
  required: false,
} as const satisfies ScriptQuestion

export const allergies = {
  id: 'history.allergies',
  section: 'history',
  kind: 'single',
  promptKey: 'history.allergies.prompt',
  hintKey: 'history.allergies.hint',
  options: [
    { id: 'medicine', labelKey: 'history.allergies.medicine', icon: 'Pill' },
    { id: 'food_other', labelKey: 'history.allergies.food_other', icon: 'ForkKnife' },
    { id: 'no', labelKey: 'common.no', icon: 'XCircle' },
    { id: 'not_sure', labelKey: 'common.not_sure', icon: 'Question' },
  ],
  required: false,
} as const satisfies ScriptQuestion

export const pregnancy = {
  id: 'history.pregnancy',
  section: 'history',
  kind: 'single',
  promptKey: 'history.pregnancy.prompt',
  hintKey: 'history.pregnancy.hint',
  options: YES_NO_NOT_SURE,
  required: false,
  showIf: showIf(QUESTION_IDS.sex, 'female'),
} as const satisfies ScriptQuestion

export const notes = {
  id: 'history.notes',
  section: 'history',
  kind: 'text',
  promptKey: 'history.notes.prompt',
  hintKey: 'history.notes.hint',
  required: false,
} as const satisfies ScriptQuestion

export const HISTORY_QUESTIONS: readonly ScriptQuestion[] = [
  conditions,
  medicines,
  allergies,
  pregnancy,
  notes,
]
