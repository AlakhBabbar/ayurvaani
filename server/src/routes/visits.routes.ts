import { Router } from 'express'
import { CHAT_RATE_PER_MINUTE } from '../constants/chat'
import { getChatHandler, sendChatHandler } from '../controllers/chat.controller'
import {
  createVisitHandler,
  followUpsHandler,
  getVisitHandler,
  listVisitsHandler,
  saveAnswerHandler,
  submitVisitHandler,
  updateVisitHandler,
  visitCountsHandler,
} from '../controllers/visits.controller'
import { requireRole } from '../middlewares/actor'
import { limit } from '../middlewares/rateLimit'

export const visitsRouter = Router()

const patient = requireRole('patient')
const doctor = requireRole('doctor')

visitsRouter.post('/', patient, createVisitHandler)
visitsRouter.get('/', doctor, listVisitsHandler)
// Registered before /:visitId so "counts" is not read as a visit id.
visitsRouter.get('/counts', doctor, visitCountsHandler)
visitsRouter.get('/:visitId', requireRole('patient', 'doctor'), getVisitHandler)
visitsRouter.put('/:visitId/answers/:questionId', patient, saveAnswerHandler)
visitsRouter.post('/:visitId/follow-ups', patient, followUpsHandler)
visitsRouter.post('/:visitId/submit', patient, submitVisitHandler)
visitsRouter.patch('/:visitId', doctor, updateVisitHandler)
visitsRouter.get('/:visitId/chat', patient, getChatHandler)
visitsRouter.post('/:visitId/chat', patient, limit(CHAT_RATE_PER_MINUTE), sendChatHandler)
