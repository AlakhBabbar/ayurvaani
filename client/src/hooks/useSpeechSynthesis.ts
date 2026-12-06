import { useCallback, useEffect, useRef, useState } from 'react'
import { SPEECH_TEXT_MAX_LENGTH } from '@/constants/app'
import { useHealth } from '@/hooks/queries/useHealth'
import { useActor } from '@/hooks/useActor'
import { useLanguage } from '@/hooks/useLanguage'
import { textToSpeech, type Actor } from '@/services/api'
import type { LanguageCode } from '@/types'
import { createLevelMeter, readLevel, type LevelMeter } from '@/utils/audioLevel'

/** One request to speak. `stop` ends it, whether it is still loading or already playing. */
interface Playback {
  stop(): void
}

// Kept simple: clips live for the page's lifetime, oldest dropped past this count; persist in Cache Storage if replays across reloads matter.
const CACHE_LIMIT = 40
/** Fetched clips as object URLs, by language and text, most recently used last. */
const clips = new Map<string, string>()

/** One player for the whole app, so two screens never talk over each other. */
let audio: HTMLAudioElement | null = null
let context: AudioContext | null = null
let meter: LevelMeter | null = null
let current: Playback | null = null

function getPlayer(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio()
    try {
      // Routed through an analyser so the voice picture can follow the loudness.
      context = new AudioContext()
      meter = createLevelMeter(context)
      context.createMediaElementSource(audio).connect(meter.analyser)
      meter.analyser.connect(context.destination)
    } catch {
      meter = null
    }
  }
  // A context made before the first touch starts suspended; later calls wake it up.
  void context?.resume().catch(() => {})
  return audio
}

/** Loudness of the voice playing right now, 0 to 1. Cheap enough to call every frame. */
function getSpeechLevel(): number {
  return current && audio && !audio.paused ? readLevel(meter) : 0
}

/** `text` cut to what one request may carry, at the last sentence end when there is one. */
function clipText(text: string): string {
  if (text.length <= SPEECH_TEXT_MAX_LENGTH) return text
  const head = text.slice(0, SPEECH_TEXT_MAX_LENGTH)
  const sentenceEnd = Math.max(...['.', '!', '?', '।', '॥'].map((mark) => head.lastIndexOf(mark)))
  if (sentenceEnd > SPEECH_TEXT_MAX_LENGTH / 3) return head.slice(0, sentenceEnd + 1)
  const space = head.lastIndexOf(' ')
  return space > 0 ? head.slice(0, space) : head
}

async function loadClip(text: string, language: LanguageCode, actor: Actor, signal: AbortSignal): Promise<string> {
  const key = `${language}\n${text}`
  const cached = clips.get(key)
  if (cached) {
    clips.delete(key)
    clips.set(key, cached)
    return cached
  }
  const url = URL.createObjectURL(await textToSpeech({ text, language }, actor, signal))
  clips.set(key, url)
  if (clips.size > CACHE_LIMIT) {
    const [oldestKey, oldestUrl] = clips.entries().next().value ?? []
    if (oldestKey && oldestUrl) {
      clips.delete(oldestKey)
      URL.revokeObjectURL(oldestUrl)
    }
  }
  return url
}

/**
 * Reads text aloud with the speech service, in the current language unless another is given.
 * Only the latest `speak` plays, across the whole app. Failures are silent: the text is on screen.
 */
export function useSpeechSynthesis(): {
  /** False when speech is turned off on the server or nobody is signed in: hide sound controls. */
  supported: boolean
  speaking: boolean
  speak(text: string, language?: LanguageCode): void
  cancel(): void
  /** Loudness of what is playing now, 0 to 1. For animation; does not re-render. */
  getLevel(): number
} {
  const { language: screenLanguage } = useLanguage()
  const actor = useActor('patient')
  const supported = useHealth().data?.speechEnabled === true && actor !== null
  const [speaking, setSpeaking] = useState(false)
  const mineRef = useRef<Playback | null>(null)

  const cancel = useCallback(() => mineRef.current?.stop(), [])
  useEffect(() => cancel, [cancel])

  const speak = useCallback(
    (text: string, language: LanguageCode = screenLanguage) => {
      const clipped = clipText(text.trim())
      if (!supported || !actor || !clipped) return
      current?.stop()
      const controller = new AbortController()
      let done = false
      const playback: Playback = {
        stop() {
          if (done) return
          done = true
          controller.abort()
          if (current === playback) {
            current = null
            audio?.pause()
          }
          if (mineRef.current === playback) mineRef.current = null
          setSpeaking(false)
        },
      }
      current = playback
      mineRef.current = playback
      loadClip(clipped, language, actor, controller.signal)
        .then(async (url) => {
          if (done) return
          const player = getPlayer()
          player.src = url
          player.onended = playback.stop
          player.onerror = playback.stop
          await player.play()
          if (!done) setSpeaking(true)
        })
        .catch(() => playback.stop())
    },
    [supported, actor, screenLanguage],
  )

  return { supported, speaking, speak, cancel, getLevel: getSpeechLevel }
}
