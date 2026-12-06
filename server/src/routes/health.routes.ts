import { Router } from 'express'
import type { HealthResponse } from '../types'
import { isLlmConfigured } from '../services/llm.service'
import { isSarvamConfigured } from '../services/sarvam/client'

export const healthRouter = Router()

healthRouter.get('/', (_req, res) => {
  const body: HealthResponse = {
    ok: true,
    aiEnabled: isLlmConfigured(),
    speechEnabled: isSarvamConfigured(),
  }
  res.json(body)
})
