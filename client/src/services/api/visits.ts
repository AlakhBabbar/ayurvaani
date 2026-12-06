import type {
  Answer,
  CreateVisitBody,
  FollowUpsResponse,
  Paginated,
  SaveAnswerBody,
  UpdateVisitBody,
  Visit,
  VisitCounts,
  VisitDetail,
  VisitListItem,
  VisitListQuery,
} from '@/types'
import { request, type Actor } from './request'

const visitPath = (visitId: string) => `/visits/${encodeURIComponent(visitId)}`

/** POST /visits: starts a visit after consent (patient). */
export function createVisit(body: CreateVisitBody, actor: Actor): Promise<Visit> {
  return request<Visit>('/visits', { method: 'POST', body, actor })
}

/** GET /visits: one page of the doctor's queue. */
export function listVisits(query: VisitListQuery, actor: Actor): Promise<Paginated<VisitListItem>> {
  return request<Paginated<VisitListItem>>('/visits', { query: { ...query }, actor })
}

/** GET /visits/counts: how many visits are in each queue tab (doctor). */
export function getVisitCounts(actor: Actor): Promise<VisitCounts> {
  return request<VisitCounts>('/visits/counts', { actor })
}

/** GET /visits/:visitId: the visit with its answers and follow-ups. */
export function getVisit(visitId: string, actor: Actor): Promise<VisitDetail> {
  return request<VisitDetail>(visitPath(visitId), { actor })
}

/** PUT /visits/:visitId/answers/:questionId: saves or replaces one answer (patient). */
export function saveAnswer(visitId: string, questionId: string, body: SaveAnswerBody, actor: Actor): Promise<Answer> {
  return request<Answer>(`${visitPath(visitId)}/answers/${encodeURIComponent(questionId)}`, {
    method: 'PUT',
    body,
    actor,
  })
}

/** POST /visits/:visitId/follow-ups: asks for AI follow-up questions (patient). */
export function requestFollowUps(visitId: string, actor: Actor): Promise<FollowUpsResponse> {
  return request<FollowUpsResponse>(`${visitPath(visitId)}/follow-ups`, { method: 'POST', actor })
}

/** POST /visits/:visitId/submit: sends the finished intake to the queue (patient). */
export function submitVisit(visitId: string, actor: Actor): Promise<Visit> {
  return request<Visit>(`${visitPath(visitId)}/submit`, { method: 'POST', actor })
}

/** PATCH /visits/:visitId: changes status or notes (doctor). */
export function updateVisit(visitId: string, body: UpdateVisitBody, actor: Actor): Promise<Visit> {
  return request<Visit>(visitPath(visitId), { method: 'PATCH', body, actor })
}
