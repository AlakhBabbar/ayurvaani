import { ArtFrame } from './ArtFrame'
import { Leaf } from './Leaf'
import { line, tone } from './art'

type ThinkingArtProps = { className?: string }

/** A short wait: a pestle slowly grinds in a mortar while two leaves drift. */
export function ThinkingArt({ className }: ThinkingArtProps) {
  return (
    <ArtFrame viewBox="0 0 200 160" className={className}>
      <circle cx="100" cy="84" r="64" fill={tone.soft} />

      <Leaf x={62} y={82} angle={-48} size={0.8} className="art-drift" />
      <Leaf x={80} y={60} angle={18} size={0.6} className="art-drift art-drift-late" />

      <g transform="translate(110 114) rotate(26)">
        <path
          className="art-grind"
          d="M-9-6A9 9 0 0 0 9-6L5-68A5 5 0 0 0-5-68Z"
          fill={tone.paper}
          stroke={tone.brand}
          {...line}
        />
      </g>

      <rect x="80" y="140" width="40" height="10" rx="5" fill={tone.brand} />
      <path
        d="M52 106H148C146 128 126 144 100 144S54 128 52 106Z"
        fill={tone.mid}
        stroke={tone.brand}
        {...line}
      />
      <rect x="44" y="96" width="112" height="12" rx="6" fill={tone.mid} stroke={tone.brand} {...line} />
    </ArtFrame>
  )
}
