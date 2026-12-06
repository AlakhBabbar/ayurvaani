import { cx } from '@/components/ui/cx'
import { useT } from '@/hooks/useT'
import type { VisitSummary } from '@/types'
import { SummaryPart } from './SummaryPart'
import { SummarySkeleton } from './SummarySkeleton'

export interface CaseSummaryProps {
  summary: VisitSummary
  /** The summary is still pending but polling has stopped. */
  timedOut: boolean
  className?: string
}

const paragraphClasses = 'max-w-[70ch] whitespace-pre-line text-base text-ink'

/** The case summary under short headings, with one quiet line saying where it came from. */
export function CaseSummary({ summary, timedOut, className }: CaseSummaryProps) {
  const { t } = useT('doctorVisit')
  const preparing = summary.status === 'pending' && !timedOut
  const ready = summary.status === 'ready'

  function note(): string {
    if (preparing) return t('summary.pending')
    if (summary.status === 'pending') return t('summary.slow')
    if (!ready) return t('summary.missing')
    return summary.source === 'ai' ? t('summary.sourceAi') : t('summary.sourceRules')
  }

  return (
    <section className={cx('flex flex-col gap-6', className)}>
      {preparing && <SummarySkeleton />}
      {ready && summary.chiefComplaint && (
        <SummaryPart heading={t('summary.chiefComplaint')}>
          <p className="max-w-[70ch] text-lg font-medium text-ink">{summary.chiefComplaint}</p>
        </SummaryPart>
      )}
      {ready && summary.history && (
        <SummaryPart heading={t('summary.history')}>
          <p className={paragraphClasses}>{summary.history}</p>
        </SummaryPart>
      )}
      {ready && summary.keyPoints.length > 0 && (
        <SummaryPart heading={t('summary.keyPoints')}>
          <ul className="flex max-w-[70ch] list-disc flex-col gap-1 ps-5 text-base text-ink marker:text-ink-faint">
            {summary.keyPoints.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </SummaryPart>
      )}
      {ready && summary.ayurvedaNotes && (
        <SummaryPart heading={t('summary.ayurvedaNotes')}>
          <p className={paragraphClasses}>{summary.ayurvedaNotes}</p>
        </SummaryPart>
      )}
      <p role="status" className="max-w-[70ch] text-sm text-ink-soft">
        {note()}
      </p>
    </section>
  )
}
