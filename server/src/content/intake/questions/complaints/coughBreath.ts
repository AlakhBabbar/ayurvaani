import type { ScriptQuestion } from '../../../../types/intakeScript'
import { QUESTION_IDS } from '../../ids'
import { NONE_OPTION, showIf } from '../shared'

const forCough = showIf(QUESTION_IDS.complaint, 'cough_breath')

export const coughType = {
  id: 'complaint.cough.type',
  section: 'complaint',
  kind: 'single',
  promptKey: 'complaint.cough.type.prompt',
  options: [
    { id: 'dry', labelKey: 'complaint.cough.type.dry' },
    { id: 'phlegm', labelKey: 'complaint.cough.type.phlegm' },
    { id: 'no_cough', labelKey: 'complaint.cough.type.no_cough' },
  ],
  required: false,
  showIf: forCough,
} as const satisfies ScriptQuestion

export const coughBreath = {
  id: 'complaint.cough.breath',
  section: 'complaint',
  kind: 'single',
  promptKey: 'complaint.cough.breath.prompt',
  options: [
    { id: 'normal', labelKey: 'complaint.cough.breath.normal', icon: 'Smiley' },
    { id: 'on_effort', labelKey: 'complaint.cough.breath.on_effort', icon: 'PersonSimpleWalk' },
    { id: 'at_rest', labelKey: 'complaint.cough.breath.at_rest', icon: 'Bed' },
    { id: 'cannot_speak', labelKey: 'complaint.cough.breath.cannot_speak', icon: 'Warning' },
  ],
  required: false,
  showIf: forCough,
} as const satisfies ScriptQuestion

export const coughDanger = {
  id: 'complaint.cough.danger',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.cough.danger.prompt',
  hintKey: 'complaint.cough.danger.hint',
  options: [
    { id: 'blood', labelKey: 'complaint.cough.danger.blood', icon: 'Drop' },
    { id: 'blue_lips', labelKey: 'complaint.cough.danger.blue_lips' },
    { id: 'chest_pain', labelKey: 'complaint.cough.danger.chest_pain', icon: 'Heartbeat' },
    { id: 'wheeze', labelKey: 'complaint.cough.danger.wheeze', icon: 'Waveform' },
    { id: 'weight_loss', labelKey: 'complaint.cough.danger.weight_loss', icon: 'Scales' },
    NONE_OPTION,
  ],
  required: false,
  showIf: forCough,
} as const satisfies ScriptQuestion

export const COUGH_BREATH_QUESTIONS: readonly ScriptQuestion[] = [coughType, coughBreath, coughDanger]
