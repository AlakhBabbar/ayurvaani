import { ArtFrame } from './ArtFrame'
import { Leaf } from './Leaf'
import { line, tone } from './art'

type WelcomeArtProps = { className?: string }

const voiceBars = [
  { x: 145.5, h: 12 },
  { x: 156.5, h: 22 },
  { x: 167.5, h: 30 },
  { x: 178.5, h: 22 },
  { x: 189.5, h: 12 },
]

/** First screen: a person speaks and is heard, with neem growing alongside. */
export function WelcomeArt({ className }: WelcomeArtProps) {
  return (
    <ArtFrame viewBox="0 0 240 200" className={className}>
      <circle cx="120" cy="96" r="80" fill={tone.soft} />
      <path d="M28 176H212" stroke={tone.rule} {...line} />

      <g className="art-sway">
        <path d="M44 176Q38 158 30 148" stroke={tone.brand} {...line} />
        <Leaf x={40} y={166} angle={-58} size={0.8} />
        <Leaf x={34} y={154} angle={-20} size={0.7} />
      </g>

      <path
        d="M60 176V166C60 145 76 132 96 132S132 145 132 166V176Z"
        fill={tone.mid}
        stroke={tone.brand}
        {...line}
      />
      <circle cx="96" cy="104" r="18" fill={tone.mid} stroke={tone.brand} {...line} />

      <path
        d="M148 36H188A20 20 0 0 1 208 56V72A20 20 0 0 1 188 92H166L122 108L150 92H148A20 20 0 0 1 128 72V56A20 20 0 0 1 148 36Z"
        fill={tone.paper}
        stroke={tone.brand}
        {...line}
      />
      <g fill={tone.brand}>
        {voiceBars.map((bar) => (
          <rect
            key={bar.x}
            className="art-voice"
            x={bar.x}
            y={64 - bar.h / 2}
            width="5"
            height={bar.h}
            rx="2.5"
          />
        ))}
      </g>

      <g className="art-sway art-sway-late">
        <path d="M196 176Q206 150 194 120" stroke={tone.brand} {...line} />
        <Leaf x={200} y={160} angle={55} />
        <Leaf x={201} y={140} angle={-50} size={0.9} />
        <Leaf x={195} y={122} angle={-8} size={0.8} />
      </g>
    </ArtFrame>
  )
}
