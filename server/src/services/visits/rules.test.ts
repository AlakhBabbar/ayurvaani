import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { FollowUpQuestion } from '../../types'
import type { ScriptQuestion } from '../../types/intakeScript'
import { AppError } from '../../utils/errors'
import {
  checkFollowUpAnswer,
  followUpAnswerOrder,
  followUpNumber,
  formatToken,
  missingRequired,
  planDoctorUpdate,
  scriptAnswerOrder,
} from './rules'

const question = (id: string, section: ScriptQuestion['section'], required = true) => ({
  id,
  section,
  required,
})

const script = [
  question('basics.age', 'basics'),
  question('complaint.main', 'complaint'),
  question('complaint.days', 'complaint'),
  question('history.meds', 'history', false),
]

const rejects = (code: string, fn: () => unknown) =>
  assert.throws(fn, (error: unknown) => error instanceof AppError && error.code === code)

test('tokens are padded to three digits', () => {
  assert.equal(formatToken(1), 'A-001')
  assert.equal(formatToken(42), 'A-042')
  assert.equal(formatToken(1234), 'A-1234')
})

test('answers are ordered by script position, follow-ups after the last complaint question', () => {
  assert.equal(scriptAnswerOrder(script, 'basics.age'), 0)
  assert.equal(scriptAnswerOrder(script, 'history.meds'), 300)
  assert.equal(followUpAnswerOrder(script, 2), 202)
  const followUps: FollowUpQuestion[] = [{ id: 'followup.x', kind: 'text', prompt: 'p', promptEn: 'p' }]
  assert.equal(followUpNumber(followUps, 'followup.3'), 3)
  assert.equal(followUpNumber(followUps, 'followup.x'), 1)
})

test('missing required questions are listed', () => {
  assert.deepEqual(
    missingRequired(script, { 'basics.age': { kind: 'number', value: 30 } }),
    ['complaint.main', 'complaint.days'],
  )
})

test('follow-up answers are checked', () => {
  const single: FollowUpQuestion = {
    id: 'followup.1',
    kind: 'single',
    prompt: 'p',
    promptEn: 'Any vomiting?',
    options: [{ id: 'yes', label: 'y', labelEn: 'Yes' }],
  }
  assert.equal(checkFollowUpAnswer(single, { kind: 'choice', optionIds: ['yes'] }).display, 'Yes')
  rejects('validation_error', () => checkFollowUpAnswer(single, { kind: 'choice', optionIds: ['no'] }))
  rejects('validation_error', () => checkFollowUpAnswer(single, { kind: 'choice', optionIds: [] }))
  const text: FollowUpQuestion = { id: 'followup.2', kind: 'text', prompt: 'p', promptEn: 'p' }
  const saved = checkFollowUpAnswer(text, { kind: 'text', text: '  two days ', language: 'hi' })
  assert.equal(saved.display, 'two days')
  rejects('validation_error', () => checkFollowUpAnswer(text, { kind: 'text', text: '  ', language: 'hi' }))
})

test('doctor status moves', () => {
  const waiting = { status: 'waiting' as const, doctorId: null }
  const held = { status: 'in_consultation' as const, doctorId: 'dr-a' }
  assert.equal(planDoctorUpdate(waiting, { status: 'in_consultation' }, 'dr-a').move, 'claim')
  // A waiting patient assigned to one doctor may still be taken by another.
  const assigned = { status: 'waiting' as const, doctorId: 'dr-b' }
  assert.equal(planDoctorUpdate(assigned, { status: 'in_consultation' }, 'dr-a').move, 'claim')
  assert.equal(planDoctorUpdate(held, { status: 'completed' }, 'dr-a').move, 'complete')
  assert.equal(planDoctorUpdate(held, { status: 'waiting' }, 'dr-a').move, 'handBack')
  assert.equal(planDoctorUpdate(held, { doctorNotes: 'ok' }, 'dr-a').notes, 'ok')
  assert.equal(
    planDoctorUpdate(waiting, { status: 'in_consultation', doctorNotes: 'n' }, 'dr-a').move,
    'claim',
  )
  rejects('conflict', () => planDoctorUpdate(held, { status: 'in_consultation' }, 'dr-b'))
  rejects('conflict', () => planDoctorUpdate(waiting, { status: 'completed' }, 'dr-a'))
  rejects('conflict', () => planDoctorUpdate(waiting, { doctorNotes: 'n' }, 'dr-a'))
  rejects('conflict', () => planDoctorUpdate(held, { status: 'waiting', doctorNotes: 'n' }, 'dr-a'))
  rejects('forbidden', () => planDoctorUpdate(held, { status: 'completed' }, 'dr-b'))
  rejects('forbidden', () => planDoctorUpdate(held, { doctorNotes: 'n' }, 'dr-b'))
})
