import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import type { TranslationEntry } from '../../models/translation.model'
import { planBatches, splitBatch } from './batches'
import { protectPlaceholders, restorePlaceholders } from './placeholders'
import { hashSource, planReuse } from './reuse'

describe('placeholders', () => {
  it('swaps names for numbered tokens and restores them after reordering', () => {
    const { text, names } = protectPlaceholders('{done} of {total}, {done} left')
    assert.equal(text, '{0} of {1}, {0} left')
    assert.deepEqual(names, ['done', 'total'])
    assert.equal(restorePlaceholders('{1} में से {0}, {0}', names), '{total} में से {done}, {done}')
  })

  it('fails when a placeholder is lost or an unknown token appears', () => {
    assert.equal(restorePlaceholders('नमस्ते', ['name']), null)
    assert.equal(restorePlaceholders('नमस्ते {0} {1}', ['name']), null)
  })

  it('leaves text without placeholders alone', () => {
    assert.deepEqual(protectPlaceholders('Continue'), { text: 'Continue', names: [] })
    assert.equal(restorePlaceholders('जारी रखें', []), 'जारी रखें')
  })
})

describe('batching', () => {
  it('packs strings until the length limit', () => {
    assert.deepEqual(planBatches(['aaaa', 'bbbb', 'cccc', 'dd'], 9), [[0, 1], [2, 3]])
  })

  it('counts characters, not bytes', () => {
    assert.deepEqual(planBatches(['नमस्ते', 'ab'], 9), [[0, 1]])
  })

  it('sends a string with its own line break alone', () => {
    assert.deepEqual(planBatches(['a', 'b\nc', 'd']), [[1], [0, 2]])
  })

  it('keeps an oversized string in a batch of its own', () => {
    assert.deepEqual(planBatches(['x'.repeat(50), 'y'], 10), [[0], [1]])
  })

  it('splits only when the piece count matches', () => {
    assert.deepEqual(splitBatch('एक\r\nदो\nतीन', 3), ['एक', 'दो', 'तीन'])
    assert.equal(splitBatch('एक दो\nतीन', 3), null)
  })
})

describe('reuse', () => {
  const entry = (english: string, text: string, origin: TranslationEntry['origin']) => ({
    text,
    sourceHash: hashSource(english),
    origin,
  })

  it('reuses entries whose English is unchanged and redoes the rest', () => {
    const stored: Record<string, TranslationEntry> = {
      'action.continue': entry('Continue', 'जारी रखें', 'auto'),
      'action.back': entry('Back', 'वापस', 'manual'),
      'title.age': entry('How old are you?', 'आपकी उम्र?', 'manual'),
    }
    const plan = planReuse(
      {
        'action.continue': 'Continue',
        'action.back': 'Back',
        'title.age': 'What is your age?',
        'title.new': 'New',
        constructor: 'Builder',
      },
      stored,
    )
    assert.deepEqual(plan.reused, { 'action.continue': 'जारी रखें', 'action.back': 'वापस' })
    assert.deepEqual(plan.missing, ['title.age', 'title.new', 'constructor'])
  })

  it('hashes short and stable', () => {
    assert.equal(hashSource('Continue'), hashSource('Continue'))
    assert.notEqual(hashSource('Continue'), hashSource('Continue.'))
    assert.equal(hashSource('Continue').length, 16)
  })
})
