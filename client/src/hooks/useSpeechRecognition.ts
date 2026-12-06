import { useCallback, useEffect, useRef, useState } from 'react'
import { useHealth } from '@/hooks/queries/useHealth'
import { useActor } from '@/hooks/useActor'
import { useLanguage } from '@/hooks/useLanguage'
import { speechToText } from '@/services/api'
import type { LanguageCode } from '@/types'
import { createLevelMeter, readLevel, type LevelMeter } from '@/utils/audioLevel'

/** Why listening stopped without a result. */
export type SpeechRecognitionFailure = 'not-allowed' | 'no-speech' | 'failed'

export interface SpeechRecognitionOptions {
  /** Called with the transcript of what was said, and the language heard when it is a supported one. */
  onResult: (text: string, language: LanguageCode | null) => void
  /** Language to listen for; "auto" lets the speech service work it out. Defaults to the screen language. */
  language?: LanguageCode | 'auto'
}

/** The speech service takes at most 30 seconds; stopping a little early leaves room. */
const MAX_RECORDING_MS = 28_000
/** The time left is shown from this many seconds before the end. */
const COUNTDOWN_FROM_S = 10
/** Shorter than this is a slip of the finger, not speech. */
const MIN_RECORDING_MS = 600
/** Below this peak loudness the recording is silence and is not sent. */
const SILENCE_LEVEL = 0.02
const TICK_MS = 200

interface Recording {
  recorder: MediaRecorder
  stream: MediaStream
  context: AudioContext | null
  meter: LevelMeter | null
  chunks: Blob[]
  startedAt: number
  peak: number
  ticker: number
  /** Set when the screen goes away: the recording is thrown away, not sent. */
  discard: boolean
}

const supportedHere =
  typeof window !== 'undefined' && typeof MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia

function release(recording: Recording) {
  window.clearInterval(recording.ticker)
  recording.stream.getTracks().forEach((track) => track.stop())
  void recording.context?.close().catch(() => {})
}

/**
 * Records one spoken answer from the microphone and has the speech service write it down.
 * `start` begins recording; `stop`, or the time limit, ends it and sends it.
 */
export function useSpeechRecognition(options: SpeechRecognitionOptions): {
  /** False when speech is off on the server, nobody is signed in, or the device cannot record. */
  supported: boolean
  /** Recording now. */
  listening: boolean
  /** Recording ended; waiting for the transcript. */
  transcribing: boolean
  /** Seconds of recording left, shown near the end only; otherwise null. */
  secondsLeft: number | null
  error: SpeechRecognitionFailure | null
  start(): void
  stop(): void
  /** Loudness of the microphone now, 0 to 1. For animation; does not re-render. */
  getLevel(): number
} {
  const { language: screenLanguage } = useLanguage()
  const actor = useActor('patient')
  const speechEnabled = useHealth().data?.speechEnabled === true
  const supported = supportedHere && speechEnabled && actor !== null
  const [listening, setListening] = useState(false)
  const [transcribing, setTranscribing] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null)
  const [error, setError] = useState<SpeechRecognitionFailure | null>(null)

  const recordingRef = useRef<Recording | null>(null)
  const openingRef = useRef(false)
  const transcriptionRef = useRef<AbortController | null>(null)
  const latest = useRef({ options, actor, screenLanguage })
  useEffect(() => {
    latest.current = { options, actor, screenLanguage }
  })

  const stop = useCallback(() => {
    const recorder = recordingRef.current?.recorder
    if (recorder && recorder.state !== 'inactive') recorder.stop()
  }, [])

  const transcribe = useCallback((audio: Blob) => {
    const { options: current, actor: caller, screenLanguage: language } = latest.current
    if (!caller) return
    const controller = new AbortController()
    transcriptionRef.current = controller
    setTranscribing(true)
    speechToText(audio, current.language ?? language, caller, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return
        const text = result.text.trim()
        if (text) latest.current.options.onResult(text, result.language)
        else setError('no-speech')
      })
      .catch(() => {
        if (!controller.signal.aborted) setError('failed')
      })
      .finally(() => {
        if (transcriptionRef.current !== controller) return
        transcriptionRef.current = null
        setTranscribing(false)
      })
  }, [])

  const begin = useCallback(
    (stream: MediaStream) => {
      const mimeType = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : ''
      // Kept simple: browsers without webm (Safari) record mp4, which the server may refuse; add a wav encoder if those matter.
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined)
      let context: AudioContext | null = null
      let meter: LevelMeter | null = null
      try {
        context = new AudioContext()
        const attached = createLevelMeter(context)
        context.createMediaStreamSource(stream).connect(attached.analyser)
        meter = attached
        void context.resume().catch(() => {})
      } catch {
        // No Web Audio: no level to show, and silence cannot be told apart from speech.
      }
      const recording: Recording = {
        recorder,
        stream,
        context,
        meter,
        chunks: [],
        startedAt: Date.now(),
        peak: meter ? 0 : 1,
        ticker: 0,
        discard: false,
      }
      recording.ticker = window.setInterval(() => {
        // A context that never started reads silence; then loudness cannot rule anything out.
        const measured = recording.context?.state === 'running'
        recording.peak = measured ? Math.max(recording.peak, readLevel(recording.meter)) : 1
        const left = Math.ceil((MAX_RECORDING_MS - (Date.now() - recording.startedAt)) / 1000)
        setSecondsLeft(left <= COUNTDOWN_FROM_S ? Math.max(left, 0) : null)
        if (left <= 0) stop()
      }, TICK_MS)
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) recording.chunks.push(event.data)
      }
      recorder.onstop = () => {
        release(recording)
        if (recordingRef.current === recording) recordingRef.current = null
        if (recording.discard) return
        setListening(false)
        setSecondsLeft(null)
        const heard = Date.now() - recording.startedAt >= MIN_RECORDING_MS && recording.peak >= SILENCE_LEVEL
        if (!heard || recording.chunks.length === 0) {
          setError('no-speech')
          return
        }
        transcribe(new Blob(recording.chunks, { type: recorder.mimeType.split(';')[0] || 'audio/webm' }))
      }
      recordingRef.current = recording
      recorder.start()
      setListening(true)
    },
    [stop, transcribe],
  )

  const start = useCallback(() => {
    if (!supported || openingRef.current || recordingRef.current) return
    transcriptionRef.current?.abort()
    transcriptionRef.current = null
    setTranscribing(false)
    setError(null)
    openingRef.current = true
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        // The screen closed while the permission prompt was up.
        if (!openingRef.current) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }
        begin(stream)
      })
      .catch((reason: unknown) => {
        const name = reason instanceof DOMException ? reason.name : ''
        setError(name === 'NotAllowedError' || name === 'SecurityError' ? 'not-allowed' : 'failed')
      })
      .finally(() => {
        openingRef.current = false
      })
  }, [supported, begin])

  useEffect(
    () => () => {
      openingRef.current = false
      transcriptionRef.current?.abort()
      const recording = recordingRef.current
      recordingRef.current = null
      if (!recording) return
      recording.discard = true
      if (recording.recorder.state !== 'inactive') recording.recorder.stop()
      else release(recording)
    },
    [],
  )

  const getLevel = useCallback(() => readLevel(recordingRef.current?.meter ?? null), [])

  return { supported, listening, transcribing, secondsLeft, error, start, stop, getLevel }
}
