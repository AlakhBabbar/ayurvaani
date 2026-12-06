import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import type { AnswerMap, AnswerValue, ComplaintId, Sex } from '../types'
import { evaluateTriage } from './triage.service'

const choice = (...optionIds: string[]): AnswerValue => ({ kind: 'choice', optionIds })

function triage(
  complaint: ComplaintId,
  extra: AnswerMap,
  age: number | null = 30,
  sex: Sex = 'male',
) {
  const answers: AnswerMap = {
    'basics.sex': choice(sex),
    'complaint.main': choice(complaint),
    ...extra,
  }
  return evaluateTriage({ answers, age, sex })
}

const ruleIds = (result: ReturnType<typeof evaluateTriage>) => result.redFlags.map((f) => f.ruleId)

describe('evaluateTriage', () => {
  it('makes chest pain with sweating an emergency', () => {
    const result = triage('chest_pain', { 'complaint.chest.danger': choice('sweating') }, 55)
    assert.equal(result.priority, 'emergency')
    assert.deepEqual(ruleIds(result), ['chest_pain_warning', 'chest_pain_over_40'])
  })

  it('makes severe breathlessness an emergency', () => {
    const result = triage('cough_breath', { 'complaint.cough.breath': choice('cannot_speak') })
    assert.equal(result.priority, 'emergency')
    assert.deepEqual(ruleIds(result), ['severe_breathlessness'])
  })

  it('makes a sudden worst headache an emergency', () => {
    const result = triage('headache', { 'complaint.headache.onset': choice('sudden') })
    assert.equal(result.priority, 'emergency')
  })

  it('makes a very high severity score urgent', () => {
    const result = triage('joint_pain', { 'complaint.severity': { kind: 'scale', value: 9 } })
    assert.equal(result.priority, 'urgent')
    assert.deepEqual(ruleIds(result), ['severe_score'])
  })

  it('makes fever in a baby under one urgent, but not in a healthy adult', () => {
    assert.equal(triage('fever', {}, 0).priority, 'urgent')
    assert.equal(triage('fever', { 'complaint.fever.danger': choice('none') }, 30).priority, 'routine')
  })

  it('makes fever with bleeding urgent at any age', () => {
    const result = triage('fever', { 'complaint.fever.danger': choice('bleeding') }, 70)
    assert.deepEqual(ruleIds(result), ['fever_warning'])
  })

  it('flags possible pregnancy with stomach pain only for women', () => {
    const answers = { 'history.pregnancy': choice('yes') }
    assert.equal(triage('stomach', answers, 25, 'female').priority, 'urgent')
    assert.equal(triage('stomach', answers, 25, 'male').priority, 'routine')
  })

  it('keeps an ordinary visit routine', () => {
    const result = triage('skin', {
      'complaint.skin.type': choice('itching'),
      'complaint.skin.danger': choice('none'),
      'complaint.severity': { kind: 'scale', value: 4 },
    })
    assert.deepEqual(result, { priority: 'routine', redFlags: [] })
  })

  it('ignores danger signs left over from a complaint the patient changed', () => {
    const result = triage('skin', { 'complaint.chest.danger': choice('sweating') }, 60)
    assert.equal(result.priority, 'routine')
  })
})
