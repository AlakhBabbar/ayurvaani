import { ArtFrame } from '../ArtFrame'
import { line, tone } from '../art'

type ComplaintArtProps = { className?: string }

/** Interview part about the main problem: a body with one spot marked. */
export function ComplaintArt({ className }: ComplaintArtProps) {
  return (
    <ArtFrame viewBox="0 0 56 56" className={className}>
      <circle cx="28" cy="28" r="26" fill={tone.soft} />
      <circle cx="28" cy="15" r="6" fill={tone.mid} stroke={tone.brand} {...line} />
      <path d="M17 46V33C17 26 22 23 28 23S39 26 39 33V46Z" fill={tone.mid} stroke={tone.brand} {...line} />
      <circle cx="31" cy="35" r="2.5" fill={tone.brand} />
      <circle cx="31" cy="35" r="5.5" stroke={tone.brand} {...line} />
    </ArtFrame>
  )
}
