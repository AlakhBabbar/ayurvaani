import { tone } from './art'

type BrandMarkProps = { className?: string }

/**
 * The logo glyph: a neem leaf giving out sound waves, "the voice of Ayurveda".
 * Unlike the illustrations its strokes scale with it, so it stays bold at 24px.
 * The midrib is drawn in the surface colour, so place it on a light background.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7 43C1 28 8 11 26 5C30 22 23 38 7 43Z" fill={tone.brand} />
      <path d="M10 39Q17 26 23 12" stroke={tone.paper} strokeWidth={2.5} strokeLinecap="round" />
      <g stroke={tone.brand} strokeWidth={4} strokeLinecap="round">
        <path d="M33 19A12 12 0 0 1 33 37" />
        <path d="M39 13A20 20 0 0 1 39 43" />
      </g>
    </svg>
  )
}
