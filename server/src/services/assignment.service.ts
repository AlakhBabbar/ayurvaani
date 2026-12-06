import { z } from 'zod'
import {
  ASSIGNMENT_SYSTEM_PROMPT,
  CANDIDATE_LABELS,
  describeAssignment,
} from '../content/prompts/assignment'
import { listDoctors } from '../repositories/doctors.repo'
import { countWaitingByDoctor, getVisit, updateVisitChecked } from '../repositories/visits.repo'
import type { Visit } from '../types'
import { conflict } from '../utils/errors'
import { chatJson, isLlmConfigured } from './llm.service'
import { rankDoctors, ruleReason, type RankedDoctor } from './assignment/rules'

const MAX_REASON_WORDS = 20

const aiPickSchema = z.object({
  choice: z.enum(CANDIDATE_LABELS),
  reason: z
    .string()
    .transform((text) => text.trim().replace(/\s+/g, ' '))
    .refine(
      (text) => text.length > 0 && text.split(' ').length <= MAX_REASON_WORDS,
      `One line of at most ${MAX_REASON_WORDS} words.`,
    ),
})

/** Lets the AI choose among the top candidates; null when it is off, fails or picks a missing letter. */
async function aiPick(
  visit: Visit,
  candidates: readonly RankedDoctor[],
): Promise<{ pick: RankedDoctor; reason: string } | null> {
  if (!isLlmConfigured() || candidates.length < 2) return null
  try {
    const reply = await chatJson({
      system: ASSIGNMENT_SYSTEM_PROMPT,
      user: describeAssignment(visit, candidates),
      schema: aiPickSchema,
      maxTokens: 120,
    })
    const pick = candidates[CANDIDATE_LABELS.indexOf(reply.choice)]
    return pick ? { pick, reason: reply.reason } : null
  } catch (error) {
    console.error(`AI doctor pick failed for visit ${visit.id}, using the rule pick`, error)
    return null
  }
}

/**
 * Picks a doctor for a submitted visit: rules shortlist, the AI may choose among the top five,
 * and the rule winner is used whenever the AI is off or fails. Writes only if the visit is still
 * waiting and unassigned. Leaves it unassigned when there are no doctors.
 */
export async function assignDoctor(visitId: string): Promise<void> {
  const visit = await getVisit(visitId)
  if (!visit || visit.status !== 'waiting' || visit.doctorId) return

  const [doctors, waiting] = await Promise.all([listDoctors(), countWaitingByDoctor()])
  const visitCase = {
    complaintId: visit.complaintId,
    language: visit.language,
    age: visit.patient.age,
    priority: visit.priority,
  }
  const ranked = rankDoctors(doctors, visitCase, waiting)
  if (ranked.length === 0) return

  const candidates = ranked.slice(0, CANDIDATE_LABELS.length)
  const chosen = (await aiPick(visit, candidates)) ?? {
    pick: ranked[0],
    reason: ruleReason(ranked[0], visitCase),
  }

  await updateVisitChecked(visitId, (current) => {
    if (current.status !== 'waiting' || current.doctorId) {
      throw conflict('The visit was taken before a doctor could be assigned.')
    }
    return {
      doctorId: chosen.pick.doctor.id,
      doctorName: chosen.pick.doctor.name,
      assignmentReason: chosen.reason,
    }
  })
}
