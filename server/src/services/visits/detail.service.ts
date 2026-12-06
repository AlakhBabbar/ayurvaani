import { EMPTY_SUMMARY } from '../../models/visit.model'
import { listAnswers } from '../../repositories/answers.repo'
import { getChat, toChatTranscript } from '../../repositories/chats.repo'
import { toSummary } from '../../repositories/mappers'
import { getFollowUps } from '../../repositories/visits.repo'
import type { VisitDetail } from '../../types'
import type { Actor } from '../../types/express'
import { forbidden } from '../../utils/errors'
import { isOwner, loadVisit } from './access'

/** A visit with its answers, follow-ups and conversation. Patients see their own, without the staff-only parts. */
export async function getVisitDetail(actor: Actor, visitId: string): Promise<VisitDetail> {
  const visit = await loadVisit(visitId)
  const isDoctor = actor.role === 'doctor'
  if (!isDoctor && !isOwner(actor, visit)) throw forbidden('This visit belongs to someone else.')

  const [answers, followUps, chat] = await Promise.all([
    listAnswers(visitId),
    getFollowUps(visitId),
    getChat(visitId),
  ])
  return {
    visit: isDoctor
      ? visit
      : { ...visit, doctorNotes: '', summary: toSummary(EMPTY_SUMMARY) },
    answers,
    followUps,
    chat: chat ? toChatTranscript(chat) : null,
  }
}
