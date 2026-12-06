import type { ScriptQuestion } from '../../../../types/intakeScript'
import { QUESTION_IDS } from '../../ids'
import { NONE_OPTION, showIf } from '../shared'

const forHeadache = showIf(QUESTION_IDS.complaint, 'headache')

export const headacheOnset = {
  id: 'complaint.headache.onset',
  section: 'complaint',
  kind: 'single',
  promptKey: 'complaint.headache.onset.prompt',
  options: [
    { id: 'sudden', labelKey: 'complaint.headache.onset.sudden', icon: 'Lightning' },
    { id: 'gradual', labelKey: 'complaint.headache.onset.gradual', icon: 'Hourglass' },
    { id: 'usual', labelKey: 'complaint.headache.onset.usual', icon: 'ArrowsClockwise' },
  ],
  required: false,
  showIf: forHeadache,
} as const satisfies ScriptQuestion

export const headacheWhere = {
  id: 'complaint.headache.where',
  section: 'complaint',
  kind: 'single',
  promptKey: 'complaint.headache.where.prompt',
  options: [
    { id: 'one_side', labelKey: 'complaint.headache.where.one_side' },
    { id: 'forehead', labelKey: 'complaint.headache.where.forehead' },
    { id: 'back', labelKey: 'complaint.headache.where.back' },
    { id: 'whole', labelKey: 'complaint.headache.where.whole' },
  ],
  required: false,
  showIf: forHeadache,
} as const satisfies ScriptQuestion

export const headacheDanger = {
  id: 'complaint.headache.danger',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.headache.danger.prompt',
  hintKey: 'complaint.headache.danger.hint',
  options: [
    { id: 'stroke_signs', labelKey: 'complaint.headache.danger.stroke_signs' },
    { id: 'vision', labelKey: 'complaint.headache.danger.vision', icon: 'Eye' },
    { id: 'fever_neck', labelKey: 'complaint.headache.danger.fever_neck', icon: 'Thermometer' },
    { id: 'confusion', labelKey: 'complaint.headache.danger.confusion', icon: 'Spiral' },
    { id: 'head_injury', labelKey: 'complaint.headache.danger.head_injury', icon: 'Bandaids' },
    NONE_OPTION,
  ],
  required: false,
  showIf: forHeadache,
} as const satisfies ScriptQuestion

export const HEADACHE_QUESTIONS: readonly ScriptQuestion[] = [
  headacheOnset,
  headacheWhere,
  headacheDanger,
]
