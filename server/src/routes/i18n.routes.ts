import { Router } from 'express'
import { translate } from '../controllers/i18n.controller'
import { limit } from '../middlewares/rateLimit'

export const i18nRouter = Router()

i18nRouter.post('/translate', limit(60), translate)
