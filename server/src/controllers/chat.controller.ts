import type { Request, Response } from 'express'
import { getActor } from '../middlewares/actor'
import { sendChatBodySchema } from '../schemas/chat.schema'
import { visitParamsSchema } from '../schemas/visits.schema'
import { getChatState, sendChatMessage } from '../services/chat/chat.service'
import type { ChatState, ChatTurn } from '../types'

export async function getChatHandler(req: Request, res: Response<ChatState>) {
  const { visitId } = visitParamsSchema.parse(req.params)
  res.json(await getChatState(getActor(req), visitId))
}

export async function sendChatHandler(req: Request, res: Response<ChatTurn>) {
  const { visitId } = visitParamsSchema.parse(req.params)
  const body = sendChatBodySchema.parse(req.body)
  res.json(await sendChatMessage(getActor(req), visitId, body))
}
