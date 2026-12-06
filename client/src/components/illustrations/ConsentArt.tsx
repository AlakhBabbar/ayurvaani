import { ArtFrame } from './ArtFrame'
import { Leaf } from './Leaf'
import { line, tone } from './art'

type ConsentArtProps = { className?: string }

/** Consent: the patient's record kept safe behind a shield marked with a leaf. */
export function ConsentArt({ className }: ConsentArtProps) {
  return (
    <ArtFrame viewBox="0 0 200 180" className={className}>
      <circle cx="100" cy="90" r="72" fill={tone.soft} />

      <path
        d="M66 26H112L134 48V140A10 10 0 0 1 124 150H66A10 10 0 0 1 56 140V36A10 10 0 0 1 66 26Z"
        fill={tone.paper}
        stroke={tone.brand}
        {...line}
      />
      <path d="M112 26V40A8 8 0 0 0 120 48H134" stroke={tone.brand} {...line} />
      <g stroke={tone.rule} {...line}>
        <path d="M72 62H112" />
        <path d="M72 78H118" />
        <path d="M72 94H100" />
      </g>

      <g className="art-rise">
        <path
          d="M138 92L166 102V122C166 141 154 153 138 160C122 153 110 141 110 122V102Z"
          fill={tone.brand}
          stroke={tone.brand}
          {...line}
        />
        <Leaf x={138} y={142} size={0.75} fill={tone.paper} />
      </g>

      <g className="art-sway">
        <Leaf x={46} y={150} angle={-34} size={0.85} />
        <Leaf x={50} y={150} angle={8} size={0.65} />
      </g>
    </ArtFrame>
  )
}
