import type { ScriptQuestion } from '../../../../types/intakeScript'
import { QUESTION_IDS } from '../../ids'
import { NONE_OPTION, showIf } from '../shared'

const forJointPain = showIf(QUESTION_IDS.complaint, 'joint_pain')

export const jointWhere = {
  id: 'complaint.joint.where',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.joint.where.prompt',
  hintKey: 'complaint.joint.where.hint',
  options: [
    { id: 'knee', labelKey: 'complaint.joint.where.knee' },
    { id: 'back', labelKey: 'complaint.joint.where.back' },
    { id: 'neck_shoulder', labelKey: 'complaint.joint.where.neck_shoulder' },
    { id: 'hand_wrist', labelKey: 'complaint.joint.where.hand_wrist', icon: 'Hand' },
    { id: 'hip', labelKey: 'complaint.joint.where.hip' },
    { id: 'foot_ankle', labelKey: 'complaint.joint.where.foot_ankle', icon: 'Footprints' },
  ],
  required: false,
  showIf: forJointPain,
} as const satisfies ScriptQuestion

export const jointSigns = {
  id: 'complaint.joint.signs',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.joint.signs.prompt',
  hintKey: 'complaint.joint.signs.hint',
  options: [
    { id: 'swelling', labelKey: 'complaint.joint.signs.swelling' },
    { id: 'morning_stiff', labelKey: 'complaint.joint.signs.morning_stiff', icon: 'SunHorizon' },
    { id: 'red_hot', labelKey: 'complaint.joint.signs.red_hot', icon: 'Fire' },
    { id: 'injury', labelKey: 'complaint.joint.signs.injury', icon: 'Bandaids' },
    NONE_OPTION,
  ],
  required: false,
  showIf: forJointPain,
} as const satisfies ScriptQuestion

export const jointDanger = {
  id: 'complaint.joint.danger',
  section: 'complaint',
  kind: 'multi',
  promptKey: 'complaint.joint.danger.prompt',
  hintKey: 'complaint.joint.danger.hint',
  options: [
    { id: 'cannot_walk', labelKey: 'complaint.joint.danger.cannot_walk', icon: 'Wheelchair' },
    { id: 'leg_weakness', labelKey: 'complaint.joint.danger.leg_weakness' },
    { id: 'bladder', labelKey: 'complaint.joint.danger.bladder', icon: 'Toilet' },
    { id: 'fever', labelKey: 'complaint.joint.danger.fever', icon: 'Thermometer' },
    NONE_OPTION,
  ],
  required: false,
  showIf: forJointPain,
} as const satisfies ScriptQuestion

export const JOINT_PAIN_QUESTIONS: readonly ScriptQuestion[] = [jointWhere, jointSigns, jointDanger]
