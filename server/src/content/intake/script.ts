import type { ScriptQuestion } from '../../types/intakeScript'
import { AYURVEDA_QUESTIONS } from './questions/ayurveda'
import { BASICS_QUESTIONS } from './questions/basics'
import { COMPLAINT_QUESTIONS } from './questions/complaint'
import { CHEST_PAIN_QUESTIONS } from './questions/complaints/chestPain'
import { COUGH_BREATH_QUESTIONS } from './questions/complaints/coughBreath'
import { FEVER_QUESTIONS } from './questions/complaints/fever'
import { HEADACHE_QUESTIONS } from './questions/complaints/headache'
import { JOINT_PAIN_QUESTIONS } from './questions/complaints/jointPain'
import { OTHER_QUESTIONS } from './questions/complaints/other'
import { SKIN_QUESTIONS } from './questions/complaints/skin'
import { STOMACH_QUESTIONS } from './questions/complaints/stomach'
import { HISTORY_QUESTIONS } from './questions/history'

/** Every fixed intake question, in the order it is asked. */
export const INTAKE_SCRIPT: readonly ScriptQuestion[] = [
  ...BASICS_QUESTIONS,
  ...COMPLAINT_QUESTIONS,
  ...FEVER_QUESTIONS,
  ...COUGH_BREATH_QUESTIONS,
  ...CHEST_PAIN_QUESTIONS,
  ...STOMACH_QUESTIONS,
  ...HEADACHE_QUESTIONS,
  ...JOINT_PAIN_QUESTIONS,
  ...SKIN_QUESTIONS,
  ...OTHER_QUESTIONS,
  ...HISTORY_QUESTIONS,
  ...AYURVEDA_QUESTIONS,
]
