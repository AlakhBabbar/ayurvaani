import type { ScriptQuestion } from '../../../../types/intakeScript'
import { QUESTION_IDS } from '../../ids'
import { NONE_OPTION, showIf } from '../shared'

const forChestPain = showIf(QUESTION_IDS.complaint, 'chest_pain')

export const chestFeel = {
  id: 'complaint.chest.feel',
  section: 'complaint',
  kind: 'single',
  promptKey: 'complaint.chest.feel.prompt',
  options: [
    { id: 'pressure', labelKey: 'complaint.chest.feel.pressure' },
    { id: 'sharp', labelKey: 'complaint.chest.feel.sharp' },
    { id: 'burning', labelKey: 'complaint.chest.feel.burning', icon: 'Fire' },
    { id: 'not_sure', labelKey: 'common.not_sure', icon: 'Question' },
  ],
  required: false,
  showIf: forChestPain,
} as const satisfies ScriptQuestion

export const chestWhen = {
  id: 'complaint.chest.when',
  section: 'complaint',
  kind: 'single',
  promptKey: 'complaint.chest.when.prompt',
  options: [
    { id: 'at_rest', labelKey: 'complaint.chest.when.at_rest', icon: 'Bed' },
    { id: 'on_effort', labelKey: 'complaint.chest.when.on_effort', icon: 'PersonSimpleWalk' },
    { id: 'on_breath', labelKey: 'complaint.chest.when.on_breath', icon: 'Wind' },
    { id: 'after_food', labelKey: 'complaint.chest.when.after_food', icon: 'ForkKnife' },
  ],
  required: false,
  showIf: forChestPain,
} as const satisfies ScriptQuestion

export const chestDanger = {
  id: 'complaint.chest.danger',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.chest.danger.prompt',
  hintKey: 'complaint.chest.danger.hint',
  options: [
    { id: 'sweating', labelKey: 'complaint.chest.danger.sweating', icon: 'Drop' },
    { id: 'spread', labelKey: 'complaint.chest.danger.spread' },
    { id: 'breathless', labelKey: 'complaint.chest.danger.breathless', icon: 'Wind' },
    { id: 'faint', labelKey: 'complaint.chest.danger.faint', icon: 'Spiral' },
    { id: 'vomiting', labelKey: 'complaint.chest.danger.vomiting' },
    NONE_OPTION,
  ],
  required: false,
  showIf: forChestPain,
} as const satisfies ScriptQuestion

export const CHEST_PAIN_QUESTIONS: readonly ScriptQuestion[] = [chestFeel, chestWhen, chestDanger]
