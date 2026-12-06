import type { Request, Response } from 'express'
import { speechToTextQuerySchema, textToSpeechBodySchema } from '../schemas/speech.schema'
import { speak, transcribe } from '../services/sarvam/speech'
import type { SpeechToTextResponse } from '../types'
import { invalid } from '../utils/errors'

/** Answers with the spoken text as mp3 bytes. */
export async function textToSpeechHandler(req: Request, res: Response<Buffer>) {
  const { text, language } = textToSpeechBodySchema.parse(req.body)
  res.type('audio/mpeg').send(await speak(text, language))
}

/** The body is the recording itself, already read into a Buffer by the raw body parser. */
export async function speechToTextHandler(req: Request, res: Response<SpeechToTextResponse>) {
  const { language } = speechToTextQuerySchema.parse(req.query)
  const audio: unknown = req.body
  if (!Buffer.isBuffer(audio) || audio.length === 0) {
    throw invalid('Send the recording as the request body (audio/webm or audio/wav).')
  }
  res.json(await transcribe(audio, req.header('content-type'), language))
}
