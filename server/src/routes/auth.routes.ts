import { Router } from 'express'
import {
  doctorLoginHandler,
  doctorMeHandler,
  doctorSignupHandler,
} from '../controllers/auth.controller'
import { requireRole } from '../middlewares/actor'
import { limit } from '../middlewares/rateLimit'

export const authRouter = Router()

authRouter.post('/doctor/signup', limit(10, 15), doctorSignupHandler)
authRouter.post('/doctor/login', limit(10, 15), doctorLoginHandler)
authRouter.get('/doctor/me', requireRole('doctor'), doctorMeHandler)
