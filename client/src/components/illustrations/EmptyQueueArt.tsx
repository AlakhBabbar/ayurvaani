import { ArtFrame } from './ArtFrame'
import { Leaf } from './Leaf'
import { line, tone } from './art'

type EmptyQueueArtProps = { className?: string }

/** The doctor's empty queue: a free bench, a cup of tea and a potted plant. */
export function EmptyQueueArt({ className }: EmptyQueueArtProps) {
  return (
    <ArtFrame viewBox="0 0 220 160" className={className}>
      <circle cx="104" cy="80" r="64" fill={tone.soft} />
      <path d="M20 136H204" stroke={tone.rule} {...line} />

      <g stroke={tone.brand} {...line}>
        <path d="M56 68V100M144 68V100M50 112V136M150 112V136" />
      </g>
      <rect x="40" y="56" width="120" height="12" rx="6" fill={tone.mid} stroke={tone.brand} {...line} />
      <rect x="34" y="100" width="132" height="12" rx="6" fill={tone.mid} stroke={tone.brand} {...line} />

      <g stroke={tone.rule} {...line}>
        <path className="art-steam" d="M72 82C69 79 75 77 72 73" />
        <path className="art-steam art-steam-late" d="M80 82C77 79 83 77 80 73" />
      </g>
      <path d="M88 89C95 89 95 96 88 96" stroke={tone.brand} {...line} />
      <path
        d="M64 86H88V94C88 98 85 100 81 100H71C67 100 64 98 64 94Z"
        fill={tone.paper}
        stroke={tone.brand}
        {...line}
      />

      <g className="art-sway">
        <Leaf x={188} y={112} angle={-58} size={0.8} />
        <Leaf x={188} y={112} angle={-18} size={1.05} />
        <Leaf x={188} y={112} angle={24} size={0.95} />
        <Leaf x={188} y={112} angle={62} size={0.75} />
      </g>
      <path d="M174 112H202L198 136H178Z" fill={tone.paper} stroke={tone.brand} {...line} />
    </ArtFrame>
  )
}
