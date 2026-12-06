import type { Request, Response } from 'express'
import { getActor } from '../middlewares/actor'
import {
  answerParamsSchema,
  createVisitBodySchema,
  saveAnswerBodySchema,
  updateVisitBodySchema,
  visitListQuerySchema,
  visitParamsSchema,
} from '../schemas/visits.schema'
import { requestFollowUps, saveVisitAnswer } from '../services/visits/answers.service'
import { startVisit } from '../services/visits/create.service'
import { getVisitDetail } from '../services/visits/detail.service'
import { getQueueCounts, listQueue } from '../services/visits/queue.service'
import { updateVisitByDoctor } from '../services/visits/status.service'
import { submitVisit } from '../services/visits/submit.service'
import type {
  Answer,
  FollowUpsResponse,
  Paginated,
  Visit,
  VisitCounts,
  VisitDetail,
  VisitListItem,
} from '../types'

export async function createVisitHandler(req: Request, res: Response<Visit>) {
  const body = createVisitBodySchema.parse(req.body)
  res.status(201).json(await startVisit(getActor(req), body))
}

export async function listVisitsHandler(req: Request, res: Response<Paginated<VisitListItem>>) {
  const query = visitListQuerySchema.parse(req.query)
  res.json(await listQueue(getActor(req), query))
}

export async function visitCountsHandler(_req: Request, res: Response<VisitCounts>) {
  res.json(await getQueueCounts())
}

export async function getVisitHandler(req: Request, res: Response<VisitDetail>) {
  const { visitId } = visitParamsSchema.parse(req.params)
  res.json(await getVisitDetail(getActor(req), visitId))
}

export async function saveAnswerHandler(req: Request, res: Response<Answer>) {
  const { visitId, questionId } = answerParamsSchema.parse(req.params)
  const { value } = saveAnswerBodySchema.parse(req.body)
  res.json(await saveVisitAnswer(getActor(req), visitId, questionId, value))
}

export async function followUpsHandler(req: Request, res: Response<FollowUpsResponse>) {
  const { visitId } = visitParamsSchema.parse(req.params)
  res.json({ questions: await requestFollowUps(getActor(req), visitId) })
}

export async function submitVisitHandler(req: Request, res: Response<Visit>) {
  const { visitId } = visitParamsSchema.parse(req.params)
  res.json(await submitVisit(getActor(req), visitId))
}

export async function updateVisitHandler(req: Request, res: Response<Visit>) {
  const { visitId } = visitParamsSchema.parse(req.params)
  const change = updateVisitBodySchema.parse(req.body)
  res.json(await updateVisitByDoctor(getActor(req), visitId, change))
}
