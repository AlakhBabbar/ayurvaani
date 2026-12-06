import { ArtFrame } from '../ArtFrame'
import { line, tone } from '../art'

type HistoryArtProps = { className?: string }

/** Interview part about past illness: a calendar with one day marked. */
export function HistoryArt({ className }: HistoryArtProps) {
  return (
    <ArtFrame viewBox="0 0 56 56" className={className}>
      <circle cx="28" cy="28" r="26" fill={tone.soft} />
      <rect x="12" y="15" width="32" height="29" rx="6" fill={tone.paper} stroke={tone.brand} {...line} />
      <path d="M12 23H44M21 11V18M35 11V18" stroke={tone.brand} {...line} />
      <g fill={tone.mid}>
        <rect x="18" y="28" width="4" height="4" rx="1" />
        <rect x="26" y="28" width="4" height="4" rx="1" />
        <rect x="34" y="28" width="4" height="4" rx="1" />
        <rect x="18" y="36" width="4" height="4" rx="1" />
        <rect x="34" y="36" width="4" height="4" rx="1" />
      </g>
      <rect x="26" y="36" width="4" height="4" rx="1" fill={tone.brand} />
    </ArtFrame>
  )
}
