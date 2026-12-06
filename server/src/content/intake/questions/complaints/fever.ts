import type { ScriptQuestion } from '../../../../types/intakeScript'
import { QUESTION_IDS } from '../../ids'
import { NONE_OPTION, showIf } from '../shared'

const forFever = showIf(QUESTION_IDS.complaint, 'fever')

export const feverPattern = {
  id: 'complaint.fever.pattern',
  section: 'complaint',
  kind: 'single',
  promptKey: 'complaint.fever.pattern.prompt',
  options: [
    { id: 'all_time', labelKey: 'complaint.fever.pattern.all_time', icon: 'Thermometer' },
    { id: 'comes_goes', labelKey: 'complaint.fever.pattern.comes_goes', icon: 'ArrowsClockwise' },
    {
      id: 'with_shivering',
      labelKey: 'complaint.fever.pattern.with_shivering',
      icon: 'Snowflake',
    },
  ],
  required: false,
  showIf: forFever,
} as const satisfies ScriptQuestion

export const feverWith = {
  id: 'complaint.fever.with',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.fever.with.prompt',
  hintKey: 'complaint.fever.with.hint',
  options: [
    { id: 'body_ache', labelKey: 'complaint.fever.with.body_ache', icon: 'PersonArmsSpread' },
    { id: 'cough_cold', labelKey: 'complaint.fever.with.cough_cold', icon: 'Wind' },
    { id: 'headache', labelKey: 'complaint.fever.with.headache', icon: 'Brain' },
    { id: 'loose_motion', labelKey: 'complaint.fever.with.loose_motion', icon: 'Toilet' },
    { id: 'burning_urine', labelKey: 'complaint.fever.with.burning_urine', icon: 'Fire' },
    NONE_OPTION,
  ],
  required: false,
  showIf: forFever,
} as const satisfies ScriptQuestion

export const feverDanger = {
  id: 'complaint.fever.danger',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.fever.danger.prompt',
  hintKey: 'complaint.fever.danger.hint',
  options: [
    { id: 'drowsy', labelKey: 'complaint.fever.danger.drowsy', icon: 'Bed' },
    { id: 'stiff_neck', labelKey: 'complaint.fever.danger.stiff_neck' },
    { id: 'bleeding', labelKey: 'complaint.fever.danger.bleeding', icon: 'Drop' },
    { id: 'breathless', labelKey: 'complaint.fever.danger.breathless', icon: 'Wind' },
    { id: 'cannot_drink', labelKey: 'complaint.fever.danger.cannot_drink', icon: 'DropSlash' },
    NONE_OPTION,
  ],
  required: false,
  showIf: forFever,
} as const satisfies ScriptQuestion

export const FEVER_QUESTIONS: readonly ScriptQuestion[] = [feverPattern, feverWith, feverDanger]
