import type { ChatState, ChatTurn, SendChatBody } from '@/types'
import { request, type Actor } from './request'

const chatPath = (visitId: string) => `/visits/${encodeURIComponent(visitId)}/chat`

/** GET /visits/:visitId/chat: the conversation so far; the first call creates the greeting (patient). */
export function getChat(visitId: string, actor: Actor): Promise<ChatState> {
  return request<ChatState>(chatPath(visitId), { actor })
}

/** POST /visits/:visitId/chat: sends one patient message and returns the assistant's reply (patient). */
export function sendChat(visitId: string, body: SendChatBody, actor: Actor): Promise<ChatTurn> {
  return request<ChatTurn>(chatPath(visitId), { method: 'POST', body, actor })
}
