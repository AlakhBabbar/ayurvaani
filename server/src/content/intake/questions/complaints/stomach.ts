import type { ScriptQuestion } from '../../../../types/intakeScript'
import { QUESTION_IDS } from '../../ids'
import { NONE_OPTION, showIf } from '../shared'

const forStomach = showIf(QUESTION_IDS.complaint, 'stomach')

export const stomachWhere = {
  id: 'complaint.stomach.where',
  section: 'complaint',
  kind: 'single',
  promptKey: 'complaint.stomach.where.prompt',
  options: [
    { id: 'upper', labelKey: 'complaint.stomach.where.upper' },
    { id: 'navel', labelKey: 'complaint.stomach.where.navel' },
    { id: 'lower_right', labelKey: 'complaint.stomach.where.lower_right' },
    { id: 'lower', labelKey: 'complaint.stomach.where.lower' },
    { id: 'all_over', labelKey: 'complaint.stomach.where.all_over' },
    { id: 'no_pain', labelKey: 'complaint.stomach.where.no_pain' },
  ],
  required: false,
  showIf: forStomach,
} as const satisfies ScriptQuestion

export const stomachWith = {
  id: 'complaint.stomach.with',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.stomach.with.prompt',
  hintKey: 'complaint.stomach.with.hint',
  options: [
    { id: 'vomiting', labelKey: 'complaint.stomach.with.vomiting' },
    { id: 'loose_motion', labelKey: 'complaint.stomach.with.loose_motion', icon: 'Toilet' },
    { id: 'constipation', labelKey: 'complaint.stomach.with.constipation' },
    { id: 'acidity', labelKey: 'complaint.stomach.with.acidity', icon: 'Fire' },
    { id: 'gas', labelKey: 'complaint.stomach.with.gas' },
    NONE_OPTION,
  ],
  required: false,
  showIf: forStomach,
} as const satisfies ScriptQuestion

export const stomachDanger = {
  id: 'complaint.stomach.danger',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.stomach.danger.prompt',
  hintKey: 'complaint.stomach.danger.hint',
  options: [
    { id: 'blood_vomit', labelKey: 'complaint.stomach.danger.blood_vomit', icon: 'Drop' },
    { id: 'blood_stool', labelKey: 'complaint.stomach.danger.blood_stool', icon: 'Drop' },
    { id: 'severe_pain', labelKey: 'complaint.stomach.danger.severe_pain', icon: 'Warning' },
    { id: 'cannot_drink', labelKey: 'complaint.stomach.danger.cannot_drink', icon: 'DropSlash' },
    { id: 'yellow_eyes', labelKey: 'complaint.stomach.danger.yellow_eyes', icon: 'Eye' },
    NONE_OPTION,
  ],
  required: false,
  showIf: forStomach,
} as const satisfies ScriptQuestion

export const STOMACH_QUESTIONS: readonly ScriptQuestion[] = [stomachWhere, stomachWith, stomachDanger]
