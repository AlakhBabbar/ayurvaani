import { useCallback, useEffect, useState } from 'react'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import type { LanguageCode } from '@/types'
import { readStorage, writeStorage } from '@/utils/storage'

const MUTED_KEY = 'ayurvaani.voice.muted'
const isBoolean = (value: unknown): value is boolean => typeof value === 'boolean'

/**
 * Reads `text` aloud each time it changes, unless the sound has been turned off.
 * Pass null while the text is not ready (still loading or still being translated).
 * Browsers stay silent until the person has touched the page once; that is expected.
 * Muted means nothing is fetched at all until the person presses a listen button.
 */
export function useReadAloud(text: string | null): {
  /** False when speech is turned off; hide the sound controls then. */
  supported: boolean
  speaking: boolean
  /** Sound turned off by the person. Remembered on this device. */
  muted: boolean
  toggleMuted(): void
  /** Reads the current text again, even when muted (the person asked for it). */
  replay(): void
  /** Reads other text the person asked to hear, even when muted. */
  speak(text: string, language?: LanguageCode): void
  stop(): void
  /** Loudness of what is playing now, 0 to 1. For animation; does not re-render. */
  getLevel(): number
} {
  const { supported, speaking, speak, cancel, getLevel } = useSpeechSynthesis()
  const [muted, setMuted] = useState(() => readStorage(MUTED_KEY, isBoolean) ?? false)

  useEffect(() => {
    if (text && !muted) speak(text)
    return cancel
  }, [text, muted, speak, cancel])

  const toggleMuted = useCallback(() => {
    setMuted((current) => {
      writeStorage(MUTED_KEY, !current)
      return !current
    })
  }, [])

  const replay = useCallback(() => {
    if (text) speak(text)
  }, [text, speak])

  return { supported, speaking, muted, toggleMuted, replay, speak, stop: cancel, getLevel }
}
