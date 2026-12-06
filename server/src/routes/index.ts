import { Router } from 'express'
import { authRouter } from './auth.routes'
import { healthRouter } from './health.routes'
import { i18nRouter } from './i18n.routes'
import { intakeRouter } from './intake.routes'
import { patientsRouter } from './patients.routes'
import { speechRouter } from './speech.routes'
import { visitsRouter } from './visits.routes'

export const apiRouter = Router()

apiRouter.use('/health', healthRouter)
apiRouter.use('/i18n', i18nRouter)
apiRouter.use('/intake', intakeRouter)
apiRouter.use('/patients', patientsRouter)
apiRouter.use('/auth', authRouter)
apiRouter.use('/visits', visitsRouter)
apiRouter.use('/speech', speechRouter)
