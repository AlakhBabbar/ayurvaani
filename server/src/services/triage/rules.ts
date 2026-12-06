import { mainComplaint, severity } from '../../content/intake/questions/complaint'
import { chestDanger } from '../../content/intake/questions/complaints/chestPain'
import { coughBreath, coughDanger } from '../../content/intake/questions/complaints/coughBreath'
import { feverDanger } from '../../content/intake/questions/complaints/fever'
import { headacheDanger, headacheOnset } from '../../content/intake/questions/complaints/headache'
import { jointDanger } from '../../content/intake/questions/complaints/jointPain'
import { otherDanger } from '../../content/intake/questions/complaints/other'
import { skinDanger } from '../../content/intake/questions/complaints/skin'
import { stomachDanger } from '../../content/intake/questions/complaints/stomach'
import { pregnancy } from '../../content/intake/questions/history'
import type { AnswerMap, RedFlag } from '../../types'
import type { TriageInput } from '../triage.service'

export interface TriageRule extends RedFlag {
  matches(input: TriageInput): boolean
}

interface ChoiceQuestion {
  readonly id: string
  readonly options: readonly { readonly id: string }[]
}

/**
 * True when the patient picked any of the options. Rules pass the script's own question
 * objects, so an option id that is renamed or removed from the script fails to compile.
 */
function picked<Q extends ChoiceQuestion>(
  answers: AnswerMap,
  question: Q,
  ...optionIds: Q['options'][number]['id'][]
): boolean {
  const answer = answers[question.id]
  return answer?.kind === 'choice' && answer.optionIds.some((id) => optionIds.includes(id))
}

function severityScore(answers: AnswerMap): number | null {
  const answer = answers[severity.id]
  return answer?.kind === 'scale' ? answer.value : null
}

export const TRIAGE_RULES: readonly TriageRule[] = [
  {
    ruleId: 'chest_pain_warning',
    severity: 'emergency',
    label: 'Chest pain with sweating, breathlessness, fainting or pain spreading to arm or jaw',
    matches: ({ answers }) => picked(answers, chestDanger, 'sweating', 'spread', 'breathless', 'faint'),
  },
  {
    ruleId: 'severe_breathlessness',
    severity: 'emergency',
    label: 'Breathless at rest, unable to speak, or blue lips',
    matches: ({ answers }) =>
      picked(answers, coughBreath, 'at_rest', 'cannot_speak') ||
      picked(answers, coughDanger, 'blue_lips'),
  },
  {
    ruleId: 'stroke_signs',
    severity: 'emergency',
    label: 'Sudden weakness in face, arm or leg, or trouble speaking',
    matches: ({ answers }) =>
      picked(answers, headacheDanger, 'stroke_signs') || picked(answers, otherDanger, 'weakness'),
  },
  {
    ruleId: 'brain_warning',
    severity: 'emergency',
    label: 'Sudden worst headache, stiff neck, fits, drowsiness or confusion',
    matches: ({ answers }) =>
      picked(answers, headacheOnset, 'sudden') ||
      picked(answers, headacheDanger, 'fever_neck', 'confusion') ||
      picked(answers, feverDanger, 'drowsy', 'stiff_neck'),
  },
  {
    ruleId: 'severe_allergy',
    severity: 'emergency',
    label: 'Skin problem with swelling of face or lips, or breathlessness',
    matches: ({ answers }) => picked(answers, skinDanger, 'face_swelling', 'breathless'),
  },
  {
    ruleId: 'gut_bleeding',
    severity: 'emergency',
    label: 'Blood in vomit or stool, or black stool',
    matches: ({ answers }) => picked(answers, stomachDanger, 'blood_vomit', 'blood_stool'),
  },
  {
    ruleId: 'general_danger',
    severity: 'emergency',
    label: 'Breathlessness, chest pain, fainting or heavy bleeding',
    matches: ({ answers }) =>
      picked(answers, otherDanger, 'breathless', 'chest_pain', 'fainting', 'bleeding'),
  },
  {
    ruleId: 'chest_pain_over_40',
    severity: 'urgent',
    label: 'Chest pain in an adult aged 40 or over',
    matches: ({ answers, age }) =>
      age !== null && age >= 40 && picked(answers, mainComplaint, 'chest_pain'),
  },
  {
    ruleId: 'coughing_blood',
    severity: 'urgent',
    label: 'Coughing up blood',
    matches: ({ answers }) => picked(answers, coughDanger, 'blood'),
  },
  {
    ruleId: 'severe_score',
    severity: 'urgent',
    label: 'Rated the problem 9 or 10 out of 10',
    matches: ({ answers }) => (severityScore(answers) ?? 0) >= 9,
  },
  {
    // Danger signs count at any age, which covers older adults with fever too.
    ruleId: 'fever_warning',
    severity: 'urgent',
    label: 'Fever in a baby under one, or fever with bleeding, breathlessness or unable to drink',
    matches: ({ answers, age }) =>
      (age !== null && age < 1 && picked(answers, mainComplaint, 'fever')) ||
      picked(answers, feverDanger, 'bleeding', 'breathless', 'cannot_drink'),
  },
  {
    ruleId: 'stomach_warning',
    severity: 'urgent',
    label: 'Severe stomach pain, yellow eyes, or unable to keep water down',
    matches: ({ answers }) =>
      picked(answers, stomachDanger, 'severe_pain', 'cannot_drink', 'yellow_eyes'),
  },
  {
    ruleId: 'pregnancy_warning',
    severity: 'urgent',
    label: 'May be pregnant, with stomach pain or headache',
    matches: ({ answers, sex }) =>
      sex === 'female' &&
      picked(answers, pregnancy, 'yes', 'not_sure') &&
      picked(answers, mainComplaint, 'stomach', 'headache'),
  },
  {
    ruleId: 'joint_warning',
    severity: 'urgent',
    label: 'Joint or back pain with fever, leg weakness, loss of bladder control or unable to walk',
    matches: ({ answers }) =>
      picked(answers, jointDanger, 'cannot_walk', 'leg_weakness', 'bladder', 'fever'),
  },
  {
    ruleId: 'skin_warning',
    severity: 'urgent',
    label: 'Skin problem with fever, fast spreading redness, or sores in mouth or eyes',
    matches: ({ answers }) =>
      picked(answers, skinDanger, 'fever', 'spreading_fast', 'mouth_eye_sores'),
  },
  {
    ruleId: 'headache_warning',
    severity: 'urgent',
    label: 'Headache with blurred vision or after a head injury',
    matches: ({ answers }) => picked(answers, headacheDanger, 'vision', 'head_injury'),
  },
]
