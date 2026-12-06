import { ArtFrame } from '../ArtFrame'
import { Leaf } from '../Leaf'
import { line, tone } from '../art'

type AyurvedaArtProps = { className?: string }

/** Interview part with Ayurveda questions: leaves in a bowl. */
export function AyurvedaArt({ className }: AyurvedaArtProps) {
  return (
    <ArtFrame viewBox="0 0 56 56" className={className}>
      <circle cx="28" cy="28" r="26" fill={tone.soft} />
      <Leaf x={27} y={33} angle={-26} size={0.6} />
      <Leaf x={30} y={33} angle={30} size={0.5} />
      <path d="M12 32H44C44 40 37 46 28 46S12 40 12 32Z" fill={tone.paper} stroke={tone.brand} {...line} />
    </ArtFrame>
  )
}
