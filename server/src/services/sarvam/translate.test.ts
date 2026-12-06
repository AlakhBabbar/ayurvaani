import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { fromSarvamTag, sarvamTag } from '../../constants/languages'
import { hasNonLatinLetters } from './translate'

describe('when text is sent for translation', () => {
  it('skips plain English and romanised Indian text', () => {
    assert.equal(hasNonLatinLetters('I have had a fever since Monday, 102°F.'), false)
    assert.equal(hasNonLatinLetters('mujhe kal se bukhar hai'), false)
    assert.equal(hasNonLatinLetters('café 12'), false)
    assert.equal(hasNonLatinLetters(''), false)
  })

  it('sends anything with an Indian script in it', () => {
    assert.equal(hasNonLatinLetters('मुझे बुखार है'), true)
    assert.equal(hasNonLatinLetters('fever ஆக உள்ளது'), true)
    assert.equal(hasNonLatinLetters('ଜ୍ୱର'), true)
  })
})

describe('language tags', () => {
  it('maps codes to tags and back', () => {
    assert.equal(sarvamTag('od'), 'od-IN')
    assert.equal(fromSarvamTag('pa-IN'), 'pa')
    assert.equal(fromSarvamTag('ur-IN'), null)
    assert.equal(fromSarvamTag(null), null)
  })
})
