import { useEffect, useRef, useSyncExternalStore } from 'react'
import { cx } from '@/components/ui/cx'

/** What the voice picture shows. */
export type VoiceState = 'idle' | 'listening' | 'thinking' | 'speaking'

export interface VoiceOrbProps {
  state: VoiceState
  /** Loudness right now, 0 to 1: the microphone while listening, the reply while speaking. Read every frame. */
  getLevel: () => number
  className?: string
}

const CENTER = 100
/** Radius of the moving shape at rest, and how far loudness pushes it out. */
const BASE_RADIUS = 46
const LEVEL_REACH = 30
const POINTS = 9

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}
const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches

/** Smooth closed outline through points around the centre (Catmull-Rom turned into cubic curves). */
function blobPath(radii: number[]): string {
  const points = radii.map((radius, index) => {
    const angle = (index / radii.length) * Math.PI * 2 - Math.PI / 2
    return [CENTER + Math.cos(angle) * radius, CENTER + Math.sin(angle) * radius]
  })
  const at = (index: number) => points[(index + points.length) % points.length]
  let d = `M${at(0)[0].toFixed(1)} ${at(0)[1].toFixed(1)}`
  for (let index = 0; index < points.length; index += 1) {
    const [p0, p1, p2, p3] = [at(index - 1), at(index), at(index + 1), at(index + 2)]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return `${d}Z`
}

const restingPath = blobPath(Array.from({ length: POINTS }, () => BASE_RADIUS))

/** Where the level should head in each state, at time `seconds`. */
function targetLevel(state: VoiceState, seconds: number, heard: number): number {
  if (state === 'listening' || state === 'speaking') return heard
  if (state === 'thinking') return 0.12
  // Idle: a slow breath, about one every four seconds.
  return 0.05 + 0.05 * Math.sin((seconds * Math.PI * 2) / 4)
}

/**
 * The voice picture of the talk-or-type screen: a soft shape that breathes when idle, grows and
 * ripples with the patient's voice while listening, circles calmly while the answer is worked
 * out, and moves with the reply while it is read aloud. Decorative; the screen states it in text.
 */
export function VoiceOrb({ state, getLevel, className }: VoiceOrbProps) {
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false)
  const svgRef = useRef<SVGSVGElement>(null)
  const blobRef = useRef<SVGPathElement>(null)
  const live = useRef({ state, getLevel })
  useEffect(() => {
    live.current = { state, getLevel }
  })

  useEffect(() => {
    const svg = svgRef.current
    const blob = blobRef.current
    if (!svg || !blob) return
    if (reducedMotion) {
      blob.setAttribute('d', restingPath)
      svg.style.setProperty('--voice-level', '0')
      svg.style.setProperty('--voice-echo', '0')
      return
    }
    let level = 0
    let echo = 0
    let frame = 0
    const tick = (now: number) => {
      const seconds = now / 1000
      const { state: shown, getLevel: read } = live.current
      const heard = shown === 'listening' || shown === 'speaking' ? Math.min(1, Math.max(0, read())) : 0
      const target = targetLevel(shown, seconds, heard)
      // Rise quickly with the voice, fall back slowly, so it feels alive rather than jumpy.
      level += (target - level) * (target > level ? 0.3 : 0.08)
      echo += (level - echo) * 0.05
      // Each point wobbles on its own two slow waves, more when the voice is louder.
      const wobble = 1.5 + level * 10
      const radii = Array.from({ length: POINTS }, (_, index) => {
        const wave = Math.sin(seconds * 1.7 + index * 1.9) * 0.6 + Math.sin(seconds * 2.9 + index * 0.7) * 0.4
        return BASE_RADIUS + level * LEVEL_REACH + wave * wobble
      })
      blob.setAttribute('d', blobPath(radii))
      svg.style.setProperty('--voice-level', level.toFixed(3))
      svg.style.setProperty('--voice-echo', echo.toFixed(3))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reducedMotion])

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      data-state={state}
      className={cx('voice', className)}
      aria-hidden="true"
      focusable="false"
    >
      <circle className="voice-halo" cx={CENTER} cy={CENTER} r="96" />
      <circle className="voice-ring" cx={CENTER} cy={CENTER} r="80" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path ref={blobRef} className="voice-blob" d={restingPath} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <g className="voice-orbit">
        <circle cx={CENTER} cy={CENTER - 60} r="5" />
        <circle cx={CENTER + 52} cy={CENTER + 30} r="4" />
        <circle cx={CENTER - 52} cy={CENTER + 30} r="3" />
      </g>
      <g className="voice-core">
        <circle className="voice-disc" cx={CENTER} cy={CENTER} r="28" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <g transform={`translate(${CENTER} ${CENTER + 16}) scale(0.9)`}>
          <path className="voice-leaf" d="M0 0C-10-8-11-24 0-34C11-24 10-8 0 0Z" />
          <path
            d="M0-3V-25"
            stroke="var(--color-brand)"
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </g>
    </svg>
  )
}
