import type { ScriptQuestion } from '../../../../types/intakeScript'
import { QUESTION_IDS } from '../../ids'
import { NONE_OPTION, showIf } from '../shared'

const forOther = showIf(QUESTION_IDS.complaint, 'other')

export const otherDescribe = {
  id: 'complaint.other.describe',
  section: 'complaint',
  kind: 'text',
  promptKey: 'complaint.other.describe.prompt',
  hintKey: 'complaint.other.describe.hint',
  required: false,
  showIf: forOther,
} as const satisfies ScriptQuestion

export const otherDanger = {
  id: 'complaint.other.danger',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.other.danger.prompt',
  hintKey: 'complaint.other.danger.hint',
  options: [
    { id: 'breathless', labelKey: 'complaint.other.danger.breathless', icon: 'Wind' },
    { id: 'chest_pain', labelKey: 'complaint.other.danger.chest_pain', icon: 'Heartbeat' },
    { id: 'fainting', labelKey: 'complaint.other.danger.fainting', icon: 'Spiral' },
    { id: 'bleeding', labelKey: 'complaint.other.danger.bleeding', icon: 'Drop' },
    { id: 'weakness', labelKey: 'complaint.other.danger.weakness' },
    NONE_OPTION,
  ],
  required: false,
  showIf: forOther,
} as const satisfies ScriptQuestion

export const OTHER_QUESTIONS: readonly ScriptQuestion[] = [otherDescribe, otherDanger]
