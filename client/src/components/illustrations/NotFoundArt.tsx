import { ArtFrame } from './ArtFrame'
import { Leaf } from './Leaf'
import { line, tone } from './art'

type NotFoundArtProps = { className?: string }

/** Not found and error pages: a signpost pointing two ways beside a faint trail. */
export function NotFoundArt({ className }: NotFoundArtProps) {
  return (
    <ArtFrame viewBox="0 0 200 160" className={className}>
      <circle cx="100" cy="78" r="62" fill={tone.soft} />
      <path d="M24 132H176" stroke={tone.rule} {...line} />
      <path d="M36 152C58 148 70 142 84 132" stroke={tone.mid} strokeDasharray="1 7" {...line} />

      <rect x="96" y="36" width="8" height="96" rx="4" fill={tone.brand} />
      <path
        d="M80 44H136L146 54L136 64H80A4 4 0 0 1 76 60V48A4 4 0 0 1 80 44Z"
        fill={tone.paper}
        stroke={tone.brand}
        {...line}
      />
      <path
        d="M120 74H64L54 84L64 94H120A4 4 0 0 0 124 90V78A4 4 0 0 0 120 74Z"
        fill={tone.paper}
        stroke={tone.brand}
        {...line}
      />

      <Leaf x={96} y={132} angle={-42} size={0.7} />
      <Leaf x={104} y={132} angle={38} size={0.65} />
      <g className="art-sway">
        <Leaf x={148} y={132} angle={-16} size={0.6} />
        <Leaf x={152} y={132} angle={26} size={0.5} />
      </g>
    </ArtFrame>
  )
}
