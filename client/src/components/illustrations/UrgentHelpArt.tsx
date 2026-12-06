import { ArtFrame } from './ArtFrame'
import { line, tone } from './art'

type UrgentHelpArtProps = { className?: string }

/** Go to the help desk now: a raised hand beside a desk bell that is ringing. */
export function UrgentHelpArt({ className }: UrgentHelpArtProps) {
  return (
    <ArtFrame viewBox="0 0 200 180" className={className}>
      <circle cx="100" cy="90" r="72" fill={tone.warnSoft} />

      <g transform="translate(58 150) rotate(10)" fill={tone.warnMid}>
        <rect x="-13" y="-34" width="26" height="40" rx="4" />
        <rect x="-19" y="-58" width="38" height="40" rx="13" />
        <rect x="-19" y="-82" width="8" height="34" rx="4" />
        <rect x="-9" y="-90" width="8" height="42" rx="4" />
        <rect x="1" y="-88" width="8" height="40" rx="4" />
        <rect x="11" y="-78" width="8" height="30" rx="4" />
        <rect x="-4.5" y="-28" width="9" height="28" rx="4.5" transform="translate(-12 -30) rotate(-48)" />
      </g>

      <rect x="74" y="134" width="96" height="12" rx="6" fill={tone.warn} />
      <path
        d="M82 134C82 106 100 90 122 90S162 106 162 134Z"
        fill={tone.paper}
        stroke={tone.warn}
        {...line}
      />
      <path d="M122 90V82" stroke={tone.warn} {...line} />
      <circle cx="122" cy="77" r="6" fill={tone.warn} />

      <g className="art-ring" stroke={tone.warn} {...line}>
        <path d="M104 66L97 59" />
        <path d="M122 60V50" />
        <path d="M140 66L147 59" />
      </g>
    </ArtFrame>
  )
}
