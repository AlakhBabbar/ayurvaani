import { createHash, randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { fromSarvamTag, sarvamTag } from '../../constants/languages'
import type { LanguageCode, SpeechToTextResponse } from '../../types'
import { unavailable } from '../../utils/errors'
import { describeSarvamError, isSarvamConfigured, sarvam } from './client'

/** Text-to-speech model whose named speakers each speak all eleven app languages. */
const TTS_MODEL = 'bulbul:v3'
/** A calm female voice; the same voice is offered as a medical persona in the newer model. */
const TTS_SPEAKER = 'ritu'
/** Speech-to-text model the service recommends, used in plain transcription mode. */
const STT_MODEL = 'saaras:v4'
/** A 30 second clip takes longer to send and transcribe than the client's default wait. */
const STT_TIMEOUT_SECONDS = 40

/** Spoken audio of fixed text is kept here, one file per sentence and language. */
// Kept simple: grows without limit and lives on one server's disk; prune by age or move to object storage if it gets big.
const TTS_CACHE_DIR = fileURLToPath(new URL('../../../.cache/tts/', import.meta.url))

const NOT_CONFIGURED = 'Voice is not available on this server.'
const FAILED = 'The voice service is not answering right now. Please try again.'

function cachePath(text: string, language: LanguageCode): string {
  const key = createHash('sha256').update(`${language}\n${text}`).digest('hex')
  return join(TTS_CACHE_DIR, `${key}.mp3`)
}

async function readCached(file: string): Promise<Buffer | null> {
  try {
    return await readFile(file)
  } catch {
    return null
  }
}

/** Writes through a temporary file so a reader never sees half an mp3. */
async function writeCached(file: string, audio: Buffer): Promise<void> {
  try {
    await mkdir(TTS_CACHE_DIR, { recursive: true })
    const temporary = `${file}.${randomUUID()}.tmp`
    await writeFile(temporary, audio)
    await rename(temporary, file)
  } catch (error) {
    console.warn(`Speech cache write failed (${error instanceof Error ? error.message : 'unknown'}).`)
  }
}

/** Reads `text` aloud in `language` as mp3. Each sentence is paid for once, then served from disk. */
export async function speak(text: string, language: LanguageCode): Promise<Buffer> {
  const file = cachePath(text, language)
  const cached = await readCached(file)
  if (cached) return cached
  if (!isSarvamConfigured()) throw unavailable(NOT_CONFIGURED)

  let audio: Buffer
  try {
    const response = await sarvam().textToSpeech.convert({
      text,
      language_code: sarvamTag(language),
      model: TTS_MODEL,
      speaker: TTS_SPEAKER,
      output_audio_codec: 'mp3',
    })
    audio = Buffer.concat(response.audios.map((part) => Buffer.from(part, 'base64')))
  } catch (error) {
    console.warn(`Sarvam text-to-speech failed (${describeSarvamError(error)}).`)
    throw unavailable(FAILED)
  }
  if (audio.length === 0) {
    console.warn('Sarvam text-to-speech returned no audio.')
    throw unavailable(FAILED)
  }
  await writeCached(file, audio)
  return audio
}

/**
 * Writes down what was said in a short recording (under 30 seconds). `contentType` is the
 * upload's type, e.g. "audio/webm;codecs=opus"; the service works out the codec itself.
 */
export async function transcribe(
  audio: Buffer,
  contentType: string | undefined,
  language: LanguageCode | 'auto',
): Promise<SpeechToTextResponse> {
  if (!isSarvamConfigured()) throw unavailable(NOT_CONFIGURED)
  const type = contentType?.split(';')[0].trim()
  try {
    const response = await sarvam().speechToText.transcribe(
      {
        file: {
          data: audio,
          filename: 'recording',
          contentType: type?.startsWith('audio/') ? type : undefined,
        },
        model: STT_MODEL,
        mode: 'transcribe',
        language_code: language === 'auto' ? 'unknown' : sarvamTag(language),
      },
      { timeoutInSeconds: STT_TIMEOUT_SECONDS },
    )
    return {
      text: response.transcript?.trim() ?? '',
      language: fromSarvamTag(response.language_code) ?? (language === 'auto' ? null : language),
    }
  } catch (error) {
    console.warn(`Sarvam speech-to-text failed (${describeSarvamError(error)}).`)
    throw unavailable(FAILED)
  }
}
