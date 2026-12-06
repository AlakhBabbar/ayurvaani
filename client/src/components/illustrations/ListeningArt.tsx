import { ArtFrame } from './ArtFrame'
import { line, tone } from './art'

type ListeningArtProps = {
  className?: string
  /** While true the bars move and rings spread; when false the bars rest low and still. */
  active?: boolean
}

const bars = [
  { x: 49, h: 24 },
  { x: 63, h: 40 },
  { x: 77, h: 56 },
  { x: 91, h: 40 },
  { x: 105, h: 24 },
]

/** Voice activity while the microphone is listening. */
export function ListeningArt({ className, active = false }: ListeningArtProps) {
  return (
    <ArtFrame viewBox="0 0 160 120" className={className}>
      {active && (
        <g stroke={tone.mid} {...line}>
          <circle className="art-ripple" cx="80" cy="60" r="50" />
          <circle className="art-ripple art-ripple-late" cx="80" cy="60" r="50" />
        </g>
      )}
      <circle cx="80" cy="60" r="44" fill={tone.soft} />
      <g fill={tone.brand}>
        {bars.map((bar) => (
          <rect
            key={bar.x}
            className={active ? 'art-bar' : 'art-bar-rest'}
            x={bar.x}
            y={60 - bar.h / 2}
            width="6"
            height={bar.h}
            rx="3"
          />
        ))}
      </g>
    </ArtFrame>
  )
}
