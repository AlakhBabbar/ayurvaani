import { ArtFrame } from './ArtFrame'
import { Leaf } from './Leaf'
import { line, tone } from './art'

type StepsArtProps = { className?: string }

/** Answering step by step: three answer tiles, the first one ticked. */
export function StepsArt({ className }: StepsArtProps) {
  return (
    <ArtFrame viewBox="0 0 120 96" className={className}>
      <circle cx="60" cy="48" r="44" fill={tone.soft} />

      <rect x="26" y="20" width="68" height="18" rx="6" fill={tone.paper} stroke={tone.brand} {...line} />
      <circle cx="37" cy="29" r="5" fill={tone.brand} />
      <path d="M34.5 29L36.5 31L39.5 27" stroke={tone.paper} {...line} />
      <path d="M48 29H82" stroke={tone.rule} {...line} />

      <g className="art-rise">
        <rect x="26" y="43" width="68" height="18" rx="6" fill={tone.paper} stroke={tone.rule} {...line} />
        <circle cx="37" cy="52" r="5" stroke={tone.rule} {...line} />
        <path d="M48 52H76" stroke={tone.rule} {...line} />
      </g>

      <rect x="26" y="66" width="68" height="18" rx="6" fill={tone.paper} stroke={tone.rule} {...line} />
      <circle cx="37" cy="75" r="5" stroke={tone.rule} {...line} />
      <path d="M48 75H70" stroke={tone.rule} {...line} />

      <Leaf x={100} y={88} angle={18} size={0.6} className="art-sway" />
    </ArtFrame>
  )
}
