import type { ScriptQuestion } from '../../../types/intakeScript'

// Simple questions a Vaidya uses to judge digestive fire (agni) and body type (prakriti).

export const appetite = {
  id: 'ayurveda.appetite',
  section: 'ayurveda',
  kind: 'single',
  promptKey: 'ayurveda.appetite.prompt',
  options: [
    { id: 'strong', labelKey: 'ayurveda.appetite.strong', icon: 'Fire' },
    { id: 'normal', labelKey: 'ayurveda.appetite.normal', icon: 'ForkKnife' },
    { id: 'low', labelKey: 'ayurveda.appetite.low', icon: 'Prohibit' },
    { id: 'irregular', labelKey: 'ayurveda.appetite.irregular', icon: 'ArrowsClockwise' },
  ],
  required: false,
} as const satisfies ScriptQuestion

export const bowel = {
  id: 'ayurveda.bowel',
  section: 'ayurveda',
  kind: 'single',
  promptKey: 'ayurveda.bowel.prompt',
  options: [
    { id: 'regular', labelKey: 'ayurveda.bowel.regular', icon: 'CheckCircle' },
    { id: 'hard', labelKey: 'ayurveda.bowel.hard' },
    { id: 'loose', labelKey: 'ayurveda.bowel.loose', icon: 'Drop' },
    { id: 'changing', labelKey: 'ayurveda.bowel.changing', icon: 'ArrowsClockwise' },
  ],
  required: false,
} as const satisfies ScriptQuestion

export const sleep = {
  id: 'ayurveda.sleep',
  section: 'ayurveda',
  kind: 'single',
  promptKey: 'ayurveda.sleep.prompt',
  options: [
    { id: 'deep', labelKey: 'ayurveda.sleep.deep', icon: 'Bed' },
    { id: 'light', labelKey: 'ayurveda.sleep.light', icon: 'Moon' },
    { id: 'hard_to_sleep', labelKey: 'ayurveda.sleep.hard_to_sleep', icon: 'Eye' },
    { id: 'heavy', labelKey: 'ayurveda.sleep.heavy', icon: 'BatteryLow' },
  ],
  required: false,
} as const satisfies ScriptQuestion

export const bodyHeat = {
  id: 'ayurveda.body_heat',
  section: 'ayurveda',
  kind: 'single',
  promptKey: 'ayurveda.body_heat.prompt',
  options: [
    { id: 'hot', labelKey: 'ayurveda.body_heat.hot', icon: 'Sun' },
    { id: 'cold', labelKey: 'ayurveda.body_heat.cold', icon: 'Snowflake' },
    { id: 'normal', labelKey: 'ayurveda.body_heat.normal', icon: 'Thermometer' },
  ],
  required: false,
} as const satisfies ScriptQuestion

export const energy = {
  id: 'ayurveda.energy',
  section: 'ayurveda',
  kind: 'single',
  promptKey: 'ayurveda.energy.prompt',
  options: [
    { id: 'calm', labelKey: 'ayurveda.energy.calm', icon: 'Smiley' },
    { id: 'restless', labelKey: 'ayurveda.energy.restless', icon: 'SmileyNervous' },
    { id: 'irritable', labelKey: 'ayurveda.energy.irritable', icon: 'SmileyAngry' },
    { id: 'tired', labelKey: 'ayurveda.energy.tired', icon: 'BatteryLow' },
  ],
  required: false,
} as const satisfies ScriptQuestion

export const AYURVEDA_QUESTIONS: readonly ScriptQuestion[] = [appetite, bowel, sleep, bodyHeat, energy]
