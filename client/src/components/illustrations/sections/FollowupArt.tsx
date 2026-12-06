import { ArtFrame } from '../ArtFrame'
import { line, tone } from '../art'

type FollowupArtProps = { className?: string }

/** Interview part with follow-up questions: two speech bubbles. */
export function FollowupArt({ className }: FollowupArtProps) {
  return (
    <ArtFrame viewBox="0 0 56 56" className={className}>
      <circle cx="28" cy="28" r="26" fill={tone.soft} />
      <rect x="22" y="12" width="24" height="18" rx="7" fill={tone.mid} />
      <path
        d="M18 22H30A8 8 0 0 1 38 30V34A8 8 0 0 1 30 42H24L15 48L18 42A8 8 0 0 1 10 34V30A8 8 0 0 1 18 22Z"
        fill={tone.paper}
        stroke={tone.brand}
        {...line}
      />
      <g fill={tone.brand}>
        <circle cx="18" cy="32" r="2" />
        <circle cx="24" cy="32" r="2" />
        <circle cx="30" cy="32" r="2" />
      </g>
    </ArtFrame>
  )
}
