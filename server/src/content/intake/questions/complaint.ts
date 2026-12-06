import type { ScriptQuestion } from '../../../types/intakeScript'
import { QUESTION_IDS } from '../ids'

/** Option ids are exactly the ComplaintId values. */
export const mainComplaint = {
  id: QUESTION_IDS.complaint,
  section: 'complaint',
  kind: 'single',
  promptKey: 'complaint.main.prompt',
  hintKey: 'complaint.main.hint',
  options: [
    { id: 'fever', labelKey: 'complaint.main.fever', icon: 'Thermometer' },
    { id: 'cough_breath', labelKey: 'complaint.main.cough_breath', icon: 'Wind' },
    { id: 'chest_pain', labelKey: 'complaint.main.chest_pain', icon: 'Heartbeat' },
    { id: 'stomach', labelKey: 'complaint.main.stomach', icon: 'BowlFood' },
    { id: 'headache', labelKey: 'complaint.main.headache', icon: 'Brain' },
    { id: 'joint_pain', labelKey: 'complaint.main.joint_pain', icon: 'Bone' },
    { id: 'skin', labelKey: 'complaint.main.skin', icon: 'HandPalm' },
    { id: 'other', labelKey: 'complaint.main.other', icon: 'Question' },
  ],
  required: true,
} as const satisfies ScriptQuestion

export const duration = {
  id: 'complaint.duration',
  section: 'complaint',
  kind: 'single',
  promptKey: 'complaint.duration.prompt',
  options: [
    { id: 'under_1_day', labelKey: 'complaint.duration.under_1_day' },
    { id: 'days_1_3', labelKey: 'complaint.duration.days_1_3' },
    { id: 'days_4_7', labelKey: 'complaint.duration.days_4_7' },
    { id: 'weeks_1_4', labelKey: 'complaint.duration.weeks_1_4' },
    { id: 'over_1_month', labelKey: 'complaint.duration.over_1_month' },
  ],
  required: false,
} as const satisfies ScriptQuestion

export const severity = {
  id: 'complaint.severity',
  section: 'complaint',
  kind: 'scale',
  promptKey: 'complaint.severity.prompt',
  hintKey: 'complaint.severity.hint',
  min: 0,
  max: 10,
  required: false,
} as const satisfies ScriptQuestion

/** Asked for every complaint, before the complaint-specific questions. */
export const COMPLAINT_QUESTIONS: readonly ScriptQuestion[] = [mainComplaint, duration, severity]
