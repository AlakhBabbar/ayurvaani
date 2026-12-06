import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { env } from './config/env'
import { attachActor } from './middlewares/actor'
import { errorHandler, notFoundHandler } from './middlewares/errorHandler'
import { apiRouter } from './routes'

export function createApp() {
  const app = express()

  app.disable('x-powered-by')
  app.use(helmet())
  app.use(cors({ origin: env.clientOrigin }))
  // Large enough for the biggest group of screen text the web app may send for translation.
  app.use(express.json({ limit: '300kb' }))
  app.use(attachActor)

  app.use('/api', apiRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
