import type { LanguageCode, SpeechToTextResponse, TextToSpeechBody } from '@/types'
import { request, type Actor } from './request'

/** POST /speech/tts: `text` read aloud, as mp3 audio (patient). */
export function textToSpeech(body: TextToSpeechBody, actor: Actor, signal?: AbortSignal): Promise<Blob> {
  return request<Blob>('/speech/tts', { method: 'POST', body, actor, signal, responseType: 'blob' })
}

/** POST /speech/stt: what was said in `audio`. `language` "auto" lets the speech service detect it (patient). */
export function speechToText(
  audio: Blob,
  language: LanguageCode | 'auto',
  actor: Actor,
  signal?: AbortSignal,
): Promise<SpeechToTextResponse> {
  return request<SpeechToTextResponse>('/speech/stt', { method: 'POST', body: audio, query: { language }, actor, signal })
}
