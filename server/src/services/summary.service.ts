import { z } from 'zod'
import type { Answer, Visit } from '../types'
import { describeCase } from '../content/prompts/caseFacts'
import { SUMMARY_SYSTEM_PROMPT } from '../content/prompts/summary'
import { EMPTY_SUMMARY } from '../models/visit.model'
import { listAnswers } from '../repositories/answers.repo'
import { getChat } from '../repositories/chats.repo'
import { getVisit, updateVisit } from '../repositories/visits.repo'
import { now } from '../utils/time'
import { chatJson, isLlmConfigured } from './llm.service'
import { ruleSummary, type SummaryFields } from './summary/ruleSummary'

const cappedText = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .transform((text) => text.slice(0, max))

const aiSummarySchema = z.object({
  chiefComplaint: cappedText(200),
  history: cappedText(1500),
  keyPoints: z
    .array(cappedText(200))
    .min(1)
    .transform((points) => points.slice(0, 6)),
  ayurvedaNotes: cappedText(600),
})

async function writeSummary(
  visit: Visit,
  answers: readonly Answer[],
  notes: readonly string[],
): Promise<{ source: 'ai' | 'rules'; fields: SummaryFields }> {
  if (isLlmConfigured()) {
    try {
      const fields = await chatJson({
        system: SUMMARY_SYSTEM_PROMPT,
        user: describeCase(visit, answers, notes),
        schema: aiSummarySchema,
        maxTokens: 900,
      })
      return { source: 'ai', fields }
    } catch (error) {
      console.error(`AI summary failed for visit ${visit.id}, using the rule-built summary`, error)
    }
  }
  return { source: 'rules', fields: ruleSummary(visit, answers) }
}

/**
 * Writes the doctor's case sheet for a submitted visit and stores it on the visit.
 * Uses the AI when it is configured and falls back to a rule-built summary when it is not
 * or when the AI call fails. Never throws: a failure is recorded as summary.status 'failed'.
 */
export async function generateVisitSummary(visitId: string): Promise<void> {
  try {
    const visit = await getVisit(visitId)
    if (!visit) throw new Error('visit not found')
    const answers = await listAnswers(visitId)
    const notes = (await getChat(visitId))?.notes ?? []
    const { source, fields } = await writeSummary(visit, answers, notes)
    await updateVisit(visitId, {
      summary: { status: 'ready', source, ...fields, generatedAt: now() },
    })
  } catch (error) {
    console.error(`Summary failed for visit ${visitId}`, error)
    try {
      await updateVisit(visitId, { summary: { ...EMPTY_SUMMARY, status: 'failed' } })
    } catch (saveError) {
      console.error(`Could not record the failed summary for visit ${visitId}`, saveError)
    }
  }
}
