import { Router } from 'express'
import { getIntakeScript } from '../controllers/intake.controller'

export const intakeRouter = Router()

intakeRouter.get('/script/:lang', getIntakeScript)
