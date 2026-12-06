import type { IntakeSection } from '@/types/intake'
import { AyurvedaArt } from './sections/AyurvedaArt'
import { BasicsArt } from './sections/BasicsArt'
import { ComplaintArt } from './sections/ComplaintArt'
import { FollowupArt } from './sections/FollowupArt'
import { HistoryArt } from './sections/HistoryArt'

type SectionArtProps = {
  section: IntakeSection
  className?: string
}

const art = {
  basics: BasicsArt,
  complaint: ComplaintArt,
  followup: FollowupArt,
  history: HistoryArt,
  ayurveda: AyurvedaArt,
} as const satisfies Record<IntakeSection, unknown>

/** Small spot drawing (designed for about 56px) that marks a part of the interview. */
export function SectionArt({ section, className }: SectionArtProps) {
  const Drawing = art[section]
  return <Drawing className={className} />
}
