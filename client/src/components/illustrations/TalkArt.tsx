import { ArtFrame } from './ArtFrame'
import { Leaf } from './Leaf'
import { line, tone } from './art'

type TalkArtProps = { className?: string }

const bars = [
  { x: 36, h: 10 },
  { x: 45, h: 18 },
  { x: 54, h: 24 },
  { x: 63, h: 16 },
  { x: 72, h: 10 },
]

/** Answering in your own words: a speech bubble with a voice in it, and a reply waiting. */
export function TalkArt({ className }: TalkArtProps) {
  return (
    <ArtFrame viewBox="0 0 120 96" className={className}>
      <circle cx="60" cy="48" r="44" fill={tone.soft} />

      <path
        d="M30 18H82A8 8 0 0 1 90 26V52A8 8 0 0 1 82 60H46L34 70V60H30A8 8 0 0 1 22 52V26A8 8 0 0 1 30 18Z"
        fill={tone.paper}
        stroke={tone.brand}
        {...line}
      />
      <g fill={tone.brand}>
        {bars.map((bar) => (
          <rect key={bar.x} className="art-voice" x={bar.x} y={39 - bar.h / 2} width="4" height={bar.h} rx="2" />
        ))}
      </g>

      <g className="art-rise">
        <path
          d="M72 64H96A6 6 0 0 1 102 70V80A6 6 0 0 1 96 86H94V92L86 86H72A6 6 0 0 1 66 80V70A6 6 0 0 1 72 64Z"
          fill={tone.mid}
          stroke={tone.brand}
          {...line}
        />
        <g fill={tone.brand}>
          <circle cx="76" cy="75" r="2" />
          <circle cx="84" cy="75" r="2" />
          <circle cx="92" cy="75" r="2" />
        </g>
      </g>

      <Leaf x={18} y={86} angle={-24} size={0.6} className="art-sway" />
    </ArtFrame>
  )
}
