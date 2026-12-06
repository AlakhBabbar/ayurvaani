import { useState } from 'react'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'

export interface VoiceAnswerOptions {
  /** Handles what was heard. Returns false when it did not fit the question. */
  onHeard: (text: string) => boolean
  /** Called just before listening starts, e.g. to stop the voice reading the question. */
  onStart?: () => void
}

/** One spoken answer: start and stop listening, and whether the last try was not understood. */
export function useVoiceAnswer({ onHeard, onStart }: VoiceAnswerOptions) {
  const [noMatch, setNoMatch] = useState(false)
  const recognition = useSpeechRecognition({
    onResult: (text) => setNoMatch(!onHeard(text)),
  })

  const toggle = () => {
    if (recognition.listening) {
      recognition.stop()
      return
    }
    onStart?.()
    setNoMatch(false)
    recognition.start()
  }

  return {
    supported: recognition.supported,
    listening: recognition.listening,
    /** Show the "we could not hear you" line. */
    notHeard: !recognition.listening && (noMatch || recognition.error !== null),
    toggle,
  }
}
