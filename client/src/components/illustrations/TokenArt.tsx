import { ArtFrame } from './ArtFrame'
import { Leaf } from './Leaf'
import { line, tone } from './art'

type TokenArtProps = { className?: string }

/**
 * Final screen: a queue slip printed out of a slot. The slip plays the one-time
 * `art-print` slide-out (about 1.6s including its delay).
 *
 * Token number area, kept empty for the screen to overlay live text:
 * x 60 to 140, y 92 to 156 in viewBox units, that is 30% to 70% of the width and
 * about 42% to 71% of the height. Its centre is (100, 124).
 */
export function TokenArt({ className }: TokenArtProps) {
  return (
    <ArtFrame viewBox="0 0 200 220" className={className}>
      <rect x="20" y="16" width="160" height="56" rx="18" fill={tone.soft} stroke={tone.brand} {...line} />
      <rect x="40" y="56" width="120" height="8" rx="4" fill={tone.brand} />

      <g className="art-print">
        <path
          d="M48 60H152V192A12 12 0 0 1 140 204H60A12 12 0 0 1 48 192Z"
          fill={tone.paper}
          stroke={tone.brand}
          {...line}
        />
        <path d="M76 78H124" stroke={tone.rule} {...line} />
        <path d="M58 170H142" stroke={tone.rule} strokeDasharray="2 6" {...line} />
        <Leaf x={100} y={196} size={0.5} />
      </g>
    </ArtFrame>
  )
}
