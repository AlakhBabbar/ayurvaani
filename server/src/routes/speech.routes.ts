import express, { Router } from 'express'
import { speechToTextHandler, textToSpeechHandler } from '../controllers/speech.controller'
import { requireRole } from '../middlewares/actor'
import { limit } from '../middlewares/rateLimit'

export const speechRouter = Router()

const patient = requireRole('patient')
/** Only this route takes a raw body: the recording, up to about 30 seconds. */
const recording = express.raw({ type: ['audio/*', 'application/octet-stream'], limit: '3mb' })

speechRouter.post('/tts', patient, limit(40), textToSpeechHandler)
speechRouter.post('/stt', patient, limit(15), recording, speechToTextHandler)
