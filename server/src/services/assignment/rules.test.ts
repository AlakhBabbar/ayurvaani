import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Doctor, DoctorProfile } from '../../types'
import { patientGroupForAge, rankDoctors, ruleReason, type AssignmentCase } from './rules'

const AT = '2026-12-05T10:00:00.000Z'

function doctor(id: string, profile: Partial<DoctorProfile>): Doctor {
  return {
    id,
    name: id,
    email: `${id}@example.com`,
    profile: {
      departments: ['kayachikitsa'],
      focusAreas: [],
      languages: ['en'],
      patientGroups: ['adults'],
      yearsOfExperience: 5,
      qualification: 'BAMS',
      seesEmergencies: true,
      ...profile,
    },
    createdAt: AT,
    lastSeenAt: AT,
  }
}

const feverInHindi: AssignmentCase = { complaintId: 'fever', language: 'hi', age: 34, priority: 'routine' }
const ids = (ranked: ReturnType<typeof rankDoctors>) => ranked.map((entry) => entry.doctor.id)

test('age groups', () => {
  assert.equal(patientGroupForAge(15), 'children')
  assert.equal(patientGroupForAge(16), 'adults')
  assert.equal(patientGroupForAge(60), 'elderly')
  assert.equal(patientGroupForAge(null), null)
})

test('the doctor who fits the case best comes first, with a matching reason', () => {
  const doctors = [
    doctor('english-only', {}),
    doctor('hindi-fever', { languages: ['hi'], focusAreas: ['fever'] }),
    doctor('hindi', { languages: ['hi', 'en'] }),
  ]
  const ranked = rankDoctors(doctors, feverInHindi, new Map())
  assert.deepEqual(ids(ranked), ['hindi-fever', 'hindi', 'english-only'])
  assert.equal(ruleReason(ranked[0], feverInHindi), 'Sees fever cases, speaks Hindi and sees adults.')
  assert.equal(ruleReason(ranked[2], { ...feverInHindi, age: null }), 'Best available doctor for this patient right now.')
})

test('ties go to fewer waiting patients, then more experience', () => {
  const doctors = [
    doctor('busy', { yearsOfExperience: 30 }),
    doctor('junior', { yearsOfExperience: 2 }),
    doctor('senior', { yearsOfExperience: 20 }),
  ]
  const ranked = rankDoctors(doctors, feverInHindi, new Map([['busy', 3]]))
  assert.deepEqual(ids(ranked), ['senior', 'junior', 'busy'])
})

test('urgent cases skip doctors who do not see emergencies, unless nobody is left', () => {
  const urgent = { ...feverInHindi, priority: 'urgent' as const }
  const calm = doctor('calm', { languages: ['hi'], focusAreas: ['fever'], seesEmergencies: false })
  const ready = doctor('ready', {})
  assert.deepEqual(ids(rankDoctors([calm, ready], urgent, new Map())), ['ready'])
  assert.deepEqual(ids(rankDoctors([calm], urgent, new Map())), ['calm'])
  assert.deepEqual(ids(rankDoctors([calm, ready], feverInHindi, new Map())), ['calm', 'ready'])
  assert.deepEqual(rankDoctors([], urgent, new Map()), [])
})
