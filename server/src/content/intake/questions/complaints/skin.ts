import type { ScriptQuestion } from '../../../../types/intakeScript'
import { QUESTION_IDS } from '../../ids'
import { NONE_OPTION, showIf } from '../shared'

const forSkin = showIf(QUESTION_IDS.complaint, 'skin')

export const skinType = {
  id: 'complaint.skin.type',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.skin.type.prompt',
  hintKey: 'complaint.skin.type.hint',
  options: [
    { id: 'itching', labelKey: 'complaint.skin.type.itching' },
    { id: 'rash', labelKey: 'complaint.skin.type.rash' },
    { id: 'boils', labelKey: 'complaint.skin.type.boils' },
    { id: 'wound', labelKey: 'complaint.skin.type.wound', icon: 'Bandaids' },
    { id: 'patches', labelKey: 'complaint.skin.type.patches' },
    { id: 'blisters', labelKey: 'complaint.skin.type.blisters', icon: 'Drop' },
  ],
  required: false,
  showIf: forSkin,
} as const satisfies ScriptQuestion

export const skinCause = {
  id: 'complaint.skin.cause',
  section: 'complaint',
  kind: 'single',
  promptKey: 'complaint.skin.cause.prompt',
  options: [
    { id: 'medicine', labelKey: 'complaint.skin.cause.medicine', icon: 'Pill' },
    { id: 'food', labelKey: 'complaint.skin.cause.food', icon: 'ForkKnife' },
    { id: 'bite', labelKey: 'complaint.skin.cause.bite', icon: 'Bug' },
    { id: 'unknown', labelKey: 'complaint.skin.cause.unknown', icon: 'Question' },
  ],
  required: false,
  showIf: forSkin,
} as const satisfies ScriptQuestion

export const skinDanger = {
  id: 'complaint.skin.danger',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.skin.danger.prompt',
  hintKey: 'complaint.skin.danger.hint',
  options: [
    { id: 'face_swelling', labelKey: 'complaint.skin.danger.face_swelling' },
    { id: 'breathless', labelKey: 'complaint.skin.danger.breathless', icon: 'Wind' },
    { id: 'fever', labelKey: 'complaint.skin.danger.fever', icon: 'Thermometer' },
    { id: 'spreading_fast', labelKey: 'complaint.skin.danger.spreading_fast' },
    { id: 'mouth_eye_sores', labelKey: 'complaint.skin.danger.mouth_eye_sores', icon: 'Eye' },
    NONE_OPTION,
  ],
  required: false,
  showIf: forSkin,
} as const satisfies ScriptQuestion

export const SKIN_QUESTIONS: readonly ScriptQuestion[] = [skinType, skinCause, skinDanger]
