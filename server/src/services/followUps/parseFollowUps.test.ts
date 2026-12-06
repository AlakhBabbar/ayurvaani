import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseFollowUps } from './parseFollowUps'

const option = (n: number) => ({ label: `विकल्प ${n}`, labelEn: `Option ${n}` })

test('keeps valid questions, drops malformed ones and assigns ids', () => {
  const raw = [
    { kind: 'text', prompt: 'दर्द कहाँ है?', promptEn: 'Where is the pain?', options: [option(1)] },
    { kind: 'single', prompt: 'कब से?', promptEn: 'Since when?', options: [option(1)] },
    { kind: 'multi', prompt: 'x', promptEn: 'x' },
    'not an object',
    { kind: 'single', prompt: 'x'.repeat(300), promptEn: 'Fever at night?', options: [option(1), { label: '' }, option(2)] },
  ]
  const result = parseFollowUps(raw, 3)
  assert.deepEqual(result, [
    { id: 'followup.1', kind: 'text', prompt: 'दर्द कहाँ है?', promptEn: 'Where is the pain?' },
    {
      id: 'followup.2',
      kind: 'single',
      prompt: 'x'.repeat(200),
      promptEn: 'Fever at night?',
      options: [
        { id: 'o1', ...option(1) },
        { id: 'o2', ...option(2) },
      ],
    },
  ])
})

test('caps the number of questions and options', () => {
  const question = { kind: 'text', prompt: 'p', promptEn: 'p' }
  assert.equal(parseFollowUps([question, question, question, question], 3).length, 3)
  const tooMany = { kind: 'single', prompt: 'p', promptEn: 'p', options: [1, 2, 3, 4, 5, 6].map(option) }
  assert.deepEqual(parseFollowUps([tooMany], 3), [])
})
