import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { Answer, AnswerValue, IntakeSection, Visit } from '../../types'
import { ruleSummary } from './ruleSummary'

const AT = '2026-12-05T10:00:00.000Z'

let order = 0
function answer(
  questionId: string,
  section: IntakeSection,
  prompt: string,
  display: string,
  value: AnswerValue = { kind: 'choice', optionIds: ['x'] },
): Answer {
  order += 1
  return { questionId, section, source: 'script', prompt, value, display, order, answeredAt: AT }
}

const visit: Visit = {
  id: 'v1',
  patientId: 'p1',
  patient: { name: 'Ramesh Kumar', age: 34, sex: 'male' },
  language: 'hi',
  status: 'waiting',
  priority: 'urgent',
  complaintId: 'fever',
  token: 'A-001',
  redFlags: [{ ruleId: 'fever.high', severity: 'urgent', label: 'High fever for over 3 days' }],
  doctorId: null,
  doctorName: null,
  assignmentReason: null,
  doctorNotes: '',
  summary: { status: 'pending', source: null, chiefComplaint: '', history: '', keyPoints: [], ayurvedaNotes: '', generatedAt: null },
  consentAcceptedAt: AT,
  createdAt: AT,
  submittedAt: AT,
  startedAt: null,
  completedAt: null,
  updatedAt: AT,
}

const answers: Answer[] = [
  answer('basics.age', 'basics', 'Age', '34', { kind: 'number', value: 34 }),
  answer('complaint.main', 'complaint', 'Main problem?', 'Fever'),
  answer('fever.days', 'complaint', 'How many days?', '4 days'),
  answer('followup.1', 'followup', 'Any chills?', 'Yes'),
  answer('history.allergies', 'history', 'Any allergies?', 'Penicillin.'),
  answer('history.notes', 'history', 'Anything else?', 'सिर में दर्द', { kind: 'text', text: 'सिर में दर्द', language: 'hi' }),
  answer('ayurveda.sleep', 'ayurveda', 'How is your sleep?', 'Poor'),
  answer('ayurveda.blank', 'ayurveda', 'Energy?', '  '),
]

test('builds every field from the answers, grouped by section', () => {
  const summary = ruleSummary(visit, answers)
  assert.equal(summary.chiefComplaint, 'Fever')
  assert.equal(
    summary.history,
    '34-year-old male. How many days: 4 days. Any chills: Yes. Any allergies: Penicillin. ' +
      'Anything else: सिर में दर्द.',
  )
  assert.deepEqual(summary.keyPoints, [
    'Red flag (urgent): High fever for over 3 days',
    'How many days: 4 days',
    'Any chills: Yes',
  ])
  assert.equal(summary.ayurvedaNotes, 'How is your sleep: Poor.')
  assert.ok(!JSON.stringify(summary).includes('Ramesh'))
})

test('fills gaps when nothing was answered', () => {
  const bare: Visit = { ...visit, patient: { name: 'X', age: null, sex: null }, redFlags: [] }
  assert.deepEqual(ruleSummary(bare, []), {
    chiefComplaint: 'Not recorded.',
    history: 'Age and sex not given.',
    keyPoints: [],
    ayurvedaNotes: 'Not recorded.',
  })
})
