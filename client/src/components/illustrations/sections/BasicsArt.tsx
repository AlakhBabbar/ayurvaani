import { ArtFrame } from '../ArtFrame'
import { line, tone } from '../art'

type BasicsArtProps = { className?: string }

/** Interview part about the patient: a person's card. */
export function BasicsArt({ className }: BasicsArtProps) {
  return (
    <ArtFrame viewBox="0 0 56 56" className={className}>
      <circle cx="28" cy="28" r="26" fill={tone.soft} />
      <rect x="9" y="15" width="38" height="28" rx="6" fill={tone.paper} stroke={tone.brand} {...line} />
      <circle cx="20" cy="25" r="4" fill={tone.mid} />
      <path d="M13 37C13 33 16 31 20 31S27 33 27 37Z" fill={tone.mid} />
      <path d="M32 25H40M32 32H38" stroke={tone.rule} {...line} />
    </ArtFrame>
  )
}
