import { DEPARTMENTS } from '../../constants/departments'
import type { Visit } from '../../types'
import type { RankedDoctor } from '../../services/assignment/rules'
import { complaintName, languageName } from '../../services/assignment/rules'

/** Letters the candidate doctors are shown under, so the model never sees a name or email. */
export const CANDIDATE_LABELS = ['A', 'B', 'C', 'D', 'E'] as const

/** System prompt for picking a doctor. The reply shape must match assignment.service. */
export const ASSIGNMENT_SYSTEM_PROMPT = `You help an Ayurveda hospital outpatient desk send a new patient to the most suitable doctor.
You get the patient's case and up to five doctors, labelled with letters. The doctors are already shortlisted by fixed rules, best first.

Pick the one doctor who fits this patient best. In order of importance:
1. The doctor can talk to the patient in their language.
2. The doctor's departments and focus areas fit the complaint and red flags.
3. The doctor sees patients of this age group (children, adults, elderly).
4. Emergency and urgent patients should go to a doctor who sees emergencies.
5. Fewer patients already waiting is better; more experience is better.

Write "reason" as one plain English line of at most 20 words, about the doctor's fit (not about the patient's identity). Do not diagnose.

Reply with JSON only, in exactly this shape:
{"choice":"A","reason":"..."}`

/** The case and the candidates as text. Leaves out the patient's name and the doctors' names and emails. */
export function describeAssignment(visit: Visit, candidates: readonly RankedDoctor[]): string {
  const { age, sex } = visit.patient
  const flags = visit.redFlags.map((flag) => `${flag.label} (${flag.severity})`)
  const lines = [
    'Patient:',
    `- Age: ${age ?? 'not given'}`,
    `- Sex: ${sex ?? 'not given'}`,
    `- Main complaint: ${visit.complaintId ? complaintName(visit.complaintId) : 'not given'}`,
    `- Priority: ${visit.priority}`,
    `- Red flags: ${flags.length > 0 ? flags.join('; ') : 'none'}`,
    `- Language: ${languageName(visit.language)}`,
    '',
    'Doctors:',
    ...candidates.map(({ doctor, waiting }, index) => {
      const { profile } = doctor
      const departments = profile.departments.map(
        (id) => DEPARTMENTS.find((department) => department.id === id)?.label ?? id,
      )
      return [
        `${CANDIDATE_LABELS[index]}:`,
        `departments: ${departments.join(', ')};`,
        `focus areas: ${profile.focusAreas.map(complaintName).join(', ') || 'none'};`,
        `languages: ${profile.languages.map(languageName).join(', ')};`,
        `sees: ${profile.patientGroups.join(', ')};`,
        `${profile.yearsOfExperience} years of experience;`,
        `qualification: ${profile.qualification};`,
        `sees emergencies: ${profile.seesEmergencies ? 'yes' : 'no'};`,
        `patients waiting: ${waiting}`,
      ].join(' ')
    }),
  ]
  return lines.join('\n')
}
