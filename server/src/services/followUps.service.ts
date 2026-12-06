import type { FollowUpQuestion } from '../types'
import { MAX_FOLLOW_UPS } from '../constants/app'
import { getLanguage } from '../constants/languages'
import { describeCase } from '../content/prompts/caseFacts'
import { followUpSystemPrompt } from '../content/prompts/followUps'
import { listAnswers } from '../repositories/answers.repo'
import { getFollowUps, getVisit, updateVisit } from '../repositories/visits.repo'
import { chatJson, isLlmConfigured } from './llm.service'
import { followUpReplySchema, parseFollowUps } from './followUps/parseFollowUps'

/**
 * Asks the AI for a few extra questions based on what the patient has said so far, in the
 * patient's language, and stores them on the visit. Returns the stored questions if they
 * were already generated. Returns an empty list when AI is off or the call fails.
 */
export async function generateFollowUps(visitId: string): Promise<FollowUpQuestion[]> {
  try {
    const existing = await getFollowUps(visitId)
    if (existing.length > 0) return existing
    if (!isLlmConfigured()) return []

    const visit = await getVisit(visitId)
    if (!visit) return []
    const answers = await listAnswers(visitId)

    const reply = await chatJson({
      system: followUpSystemPrompt(getLanguage(visit.language).englishName, MAX_FOLLOW_UPS),
      user: describeCase(visit, answers),
      schema: followUpReplySchema,
    })
    const followUps = parseFollowUps(reply.questions, MAX_FOLLOW_UPS)
    await updateVisit(visitId, { followUps })
    return followUps
  } catch (error) {
    console.error(`Follow-up questions failed for visit ${visitId}`, error)
    return []
  }
}
