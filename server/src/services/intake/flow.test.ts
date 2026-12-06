import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { TEXT_ANSWER_MAX_LENGTH } from '../../constants/app'
import { COMPLAINT_IDS, QUESTION_IDS } from '../../content/intake/ids'
import * as ayurveda from '../../content/intake/questions/ayurveda'
import * as basics from '../../content/intake/questions/basics'
import * as complaint from '../../content/intake/questions/complaint'
import * as chestPain from '../../content/intake/questions/complaints/chestPain'
import * as coughBreath from '../../content/intake/questions/complaints/coughBreath'
import * as fever from '../../content/intake/questions/complaints/fever'
import * as headache from '../../content/intake/questions/complaints/headache'
import * as jointPain from '../../content/intake/questions/complaints/jointPain'
import * as other from '../../content/intake/questions/complaints/other'
import * as skin from '../../content/intake/questions/complaints/skin'
import * as stomach from '../../content/intake/questions/complaints/stomach'
import * as history from '../../content/intake/questions/history'
import { INTAKE_SCRIPT } from '../../content/intake/script'
import type { AnswerValue, ComplaintId } from '../../types'
import type { ScriptQuestion } from '../../types/intakeScript'
import {
  describeAnswer,
  describeQuestion,
  findScriptQuestion,
  getVisibleQuestions,
  isAnswerValid,
} from './flow'

const choice = (...optionIds: string[]): AnswerValue => ({ kind: 'choice', optionIds })

function pathFor(complaintId: ComplaintId, sex = 'male'): ScriptQuestion[] {
  return getVisibleQuestions({
    [QUESTION_IDS.sex]: choice(sex),
    [QUESTION_IDS.complaint]: choice(complaintId),
  })
}

function question(id: string): ScriptQuestion {
  const found = findScriptQuestion(id)
  assert.ok(found, `missing question ${id}`)
  return found
}

describe('intake script', () => {
  it('has unique question ids and unique option ids per question', () => {
    const ids = INTAKE_SCRIPT.map((q) => q.id)
    assert.equal(new Set(ids).size, ids.length)
    for (const q of INTAKE_SCRIPT) {
      const optionIds = (q.options ?? []).map((option) => option.id)
      assert.equal(new Set(optionIds).size, optionIds.length, q.id)
    }
  })

  it('has the questions other code depends on, with the agreed option ids', () => {
    assert.equal(question(QUESTION_IDS.age).kind, 'number')
    assert.deepEqual(question(QUESTION_IDS.sex).options?.map((o) => o.id), ['female', 'male', 'other'])
    assert.deepEqual(question(QUESTION_IDS.complaint).options?.map((o) => o.id), COMPLAINT_IDS)
  })

  it('only points showIf at earlier choice questions and options that exist', () => {
    INTAKE_SCRIPT.forEach((q, index) => {
      if (!q.showIf) return
      const target = INTAKE_SCRIPT.findIndex((entry) => entry.id === q.showIf?.questionId)
      assert.ok(target >= 0 && target < index, `${q.id} depends on a later or missing question`)
      const optionIds = INTAKE_SCRIPT[target].options?.map((option) => option.id) ?? []
      for (const id of q.showIf.anyOf) assert.ok(optionIds.includes(id), `${q.id}: ${id}`)
    })
  })

  it('contains every question the section files define, so triage rules read real questions', () => {
    const sections = [basics, complaint, history, ayurveda]
    const complaints = [fever, coughBreath, chestPain, stomach, headache, jointPain, skin, other]
    for (const mod of [...sections, ...complaints]) {
      for (const value of Object.values(mod)) {
        if (typeof value === 'object' && value !== null && 'promptKey' in value) {
          assert.ok(INTAKE_SCRIPT.some((q) => q === value), `${String(value.promptKey)} not in script`)
        }
      }
    }
  })

  it('keeps choice questions to at most 6 options, except the main complaint', () => {
    for (const q of INTAKE_SCRIPT) {
      if (q.kind === 'single' || q.kind === 'multi') assert.ok(q.options?.length, q.id)
      if (q.id !== QUESTION_IDS.complaint) assert.ok((q.options?.length ?? 0) <= 6, q.id)
    }
  })

  it('makes only age, sex and the main complaint required', () => {
    const required = INTAKE_SCRIPT.filter((q) => q.required).map((q) => q.id)
    assert.deepEqual(required, [QUESTION_IDS.age, QUESTION_IDS.sex, QUESTION_IDS.complaint])
  })
})

describe('getVisibleQuestions', () => {
  it('shows only the basics and general questions before a complaint is picked', () => {
    const ids = getVisibleQuestions({}).map((q) => q.id)
    assert.ok(ids.includes(QUESTION_IDS.complaint))
    assert.ok(!ids.some((id) => id.startsWith('complaint.fever.')))
    assert.ok(!ids.includes(history.pregnancy.id))
  })

  it('changes with the complaint', () => {
    const feverIds = pathFor('fever').map((q) => q.id)
    const chestIds = pathFor('chest_pain').map((q) => q.id)
    assert.ok(feverIds.includes(fever.feverDanger.id))
    assert.ok(!feverIds.includes(chestPain.chestDanger.id))
    assert.ok(chestIds.includes(chestPain.chestDanger.id))
    assert.ok(pathFor('other').some((q) => q.id === other.otherDescribe.id))
  })

  it('asks about pregnancy only when sex is female', () => {
    assert.ok(pathFor('fever', 'female').some((q) => q.id === history.pregnancy.id))
    assert.ok(!pathFor('fever', 'male').some((q) => q.id === history.pregnancy.id))
  })

  it('gives every complaint path the required questions and 15 to 18 questions in all', () => {
    for (const complaintId of COMPLAINT_IDS) {
      for (const sex of ['female', 'male']) {
        const path = pathFor(complaintId, sex)
        const ids = path.map((q) => q.id)
        for (const id of Object.values(QUESTION_IDS)) assert.ok(ids.includes(id), `${complaintId}`)
        assert.ok(path.length >= 15 && path.length <= 18, `${complaintId} ${sex}: ${path.length}`)
      }
    }
  })
})

describe('isAnswerValid', () => {
  const age = question(QUESTION_IDS.age)
  const sex = question(QUESTION_IDS.sex)
  const severity = question(complaint.severity.id)
  const danger = question(fever.feverDanger.id)
  const notes = question(history.notes.id)

  it('checks single choices', () => {
    assert.ok(isAnswerValid(sex, choice('female')))
    assert.ok(!isAnswerValid(sex, choice('female', 'male')))
    assert.ok(!isAnswerValid(sex, choice('alien')))
    assert.ok(!isAnswerValid(sex, choice()))
    assert.ok(!isAnswerValid(sex, { kind: 'number', value: 1 }))
  })

  it('checks multi choices and the exclusive option', () => {
    assert.ok(isAnswerValid(danger, choice('bleeding', 'breathless')))
    assert.ok(isAnswerValid(danger, choice('none')))
    assert.ok(!isAnswerValid(danger, choice('none', 'bleeding')))
    assert.ok(!isAnswerValid(danger, choice('bleeding', 'bleeding')))
    assert.ok(!isAnswerValid(danger, choice('bleeding', 'unknown')))
    assert.ok(!isAnswerValid(danger, choice()))
  })

  it('checks numbers and scales', () => {
    assert.ok(isAnswerValid(age, { kind: 'number', value: 0 }))
    assert.ok(isAnswerValid(age, { kind: 'number', value: 120 }))
    assert.ok(!isAnswerValid(age, { kind: 'number', value: 121 }))
    assert.ok(!isAnswerValid(age, { kind: 'number', value: 3.5 }))
    assert.ok(!isAnswerValid(age, { kind: 'scale', value: 30 }))
    assert.ok(isAnswerValid(severity, { kind: 'scale', value: 10 }))
    assert.ok(!isAnswerValid(severity, { kind: 'scale', value: -1 }))
  })

  it('checks free text', () => {
    assert.ok(isAnswerValid(notes, { kind: 'text', text: 'I had surgery last year', language: 'en' }))
    assert.ok(!isAnswerValid(notes, { kind: 'text', text: '   ', language: 'hi' }))
    const long = 'a'.repeat(TEXT_ANSWER_MAX_LENGTH + 1)
    assert.ok(!isAnswerValid(notes, { kind: 'text', text: long, language: 'en' }))
  })
})

describe('describeQuestion and describeAnswer', () => {
  it('describes questions and answers in English', () => {
    const danger = question(fever.feverDanger.id)
    assert.equal(describeQuestion(question(QUESTION_IDS.age)), 'How old are you?')
    assert.equal(describeAnswer(danger, choice('stiff_neck', 'breathless')), 'Stiff neck, Trouble breathing')
    assert.equal(describeAnswer(question(complaint.severity.id), { kind: 'scale', value: 7 }), '7 out of 10')
    assert.equal(describeAnswer(question(QUESTION_IDS.age), { kind: 'number', value: 34 }), '34')
    const text: AnswerValue = { kind: 'text', text: 'Pain in my ear', language: 'en' }
    assert.equal(describeAnswer(question(history.notes.id), text), 'Pain in my ear')
  })
})
