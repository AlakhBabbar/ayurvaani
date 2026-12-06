import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CHAT_MAX_NOTES } from '../../constants/chat'
import type { AnswerMap } from '../../types'
import { getVisibleQuestions } from '../intake/flow'
import {
  chatProgress,
  countAsks,
  mergeNotes,
  openQuestions,
  pickAnswers,
  planCompaction,
  turnReplySchema,
} from './rules'

const lines = (count: number, size: number) =>
  Array.from({ length: count }, () => ({ english: 'x'.repeat(size) }))

test('history is folded only when over budget, keeping the last four messages', () => {
  assert.equal(planCompaction(lines(6, 100), 0), null)
  assert.equal(planCompaction(lines(4, 5000), 0), null)
  assert.equal(planCompaction(lines(10, 600), 0), 6)
  assert.equal(planCompaction(lines(10, 600), 6), null)
})

test('a model reply becomes validated answers, opening branch questions on the way', () => {
  const reply = turnReplySchema.parse({
    answers: [
      { id: 'basics.age', number: 45 },
      { id: 'basics.sex', options: ['male'] },
      { id: 'complaint.main', options: ['fever'] },
      { id: 'complaint.fever.with', options: ['body_ache', 'cough_cold'] },
      { id: 'history.allergies', options: ['no'] },
      { id: 'complaint.severity', number: 14 },
      { id: 'complaint.chest.feel', options: ['sharp'] },
      { id: 'history.conditions', options: ['diabetes', 'none'] },
      { id: 'unknown.question', options: ['x'] },
      'not an object',
    ],
    reply: 'How long have you had the fever?',
  })
  assert.deepEqual(reply.notes, [])
  const picked = pickAnswers(reply.answers, { 'basics.age': { kind: 'number', value: 45 } })
  assert.deepEqual(
    picked.map((answer) => answer.questionId),
    ['basics.sex', 'complaint.main', 'complaint.fever.with', 'history.allergies'],
  )
})

test('a correction given as an English label replaces the saved answer', () => {
  const saved: AnswerMap = { 'complaint.duration': { kind: 'choice', optionIds: ['days_1_3'] } }
  const picked = pickAnswers([{ id: 'complaint.duration', options: ['Four to seven days'] }], saved)
  assert.deepEqual(picked, [
    { questionId: 'complaint.duration', value: { kind: 'choice', optionIds: ['days_4_7'] } },
  ])
  assert.deepEqual(pickAnswers([{ id: 'complaint.duration', options: ['days_1_3'] }], saved), [])
})

test('a reply without text is rejected so the turn can be retried', () => {
  assert.equal(turnReplySchema.safeParse({ answers: [], reply: ' ' }).success, false)
})

test('progress counts what applies; optional questions asked once count as done', () => {
  const answers: AnswerMap = {
    'basics.age': { kind: 'number', value: 30 },
    'basics.sex': { kind: 'choice', optionIds: ['male'] },
    'complaint.main': { kind: 'choice', optionIds: ['headache'] },
  }
  const visible = getVisibleQuestions(answers)
  const optional = visible.filter((question) => !(question.id in answers)).map((q) => q.id)
  assert.deepEqual(chatProgress(visible, answers, {}), {
    answered: 3,
    total: visible.length,
    complete: false,
  })
  const askedOnce = Object.fromEntries(optional.map((id) => [id, 1]))
  assert.equal(chatProgress(visible, answers, askedOnce).complete, true)
  assert.equal(chatProgress(visible, {}, askedOnce).complete, false)
})

test('optional questions asked twice stop being sent; asks count only open questions', () => {
  const visible = getVisibleQuestions({})
  const asks = ['basics.age', 'complaint.duration']
  const counts = countAsks({}, [...asks, 'complaint.duration', 'nope'], visible)
  assert.deepEqual(counts, { 'basics.age': 1, 'complaint.duration': 1 })
  const twice = countAsks(counts, asks, visible)
  const open = openQuestions(visible, {}, twice).map((question) => question.id)
  assert.ok(open.includes('basics.age'), 'required stays')
  assert.ok(!open.includes('complaint.duration'), 'optional dropped')
})

test('notes are trimmed, deduplicated and capped, oldest dropped', () => {
  const fresh = ['  pain worse at  night ', '', 'Took paracetamol']
  assert.deepEqual(mergeNotes(['Pain worse at night'], fresh), ['Pain worse at night', 'Took paracetamol'])
  const many = mergeNotes([], Array.from({ length: 15 }, (_, index) => `note ${index}`))
  assert.equal(many.length, CHAT_MAX_NOTES)
  assert.equal(many[0], 'note 3')
  assert.equal(mergeNotes([], ['y'.repeat(300)])[0].length, 160)
})
