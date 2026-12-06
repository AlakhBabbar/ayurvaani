import { Link } from 'react-router'
import { PriorityBadge } from '@/components/ui/PriorityBadge'
import { pressableClasses } from '@/components/ui/buttonStyles'
import { cx } from '@/components/ui/cx'
import type { QueueRowText } from '@/hooks/doctor/useQueueRowText'
import { paths } from '@/routes/paths'
import type { VisitListItem } from '@/types'
import { RedFlagCount } from './RedFlagCount'

interface QueueCardProps {
  item: VisitListItem
  text: QueueRowText
  showDoctor: boolean
}

/** One patient as a bordered row for narrow screens. The whole row is a single link. */
export function QueueCard({ item, text, showDoctor }: QueueCardProps) {
  return (
    <Link
      to={paths.doctorVisit(item.id)}
      className={cx(
        'flex flex-col gap-1.5 rounded-card border border-line bg-surface px-4 py-3 text-sm transition-colors hover:bg-sunken',
        pressableClasses,
      )}
    >
      <span className="flex flex-wrap items-center justify-between gap-2">
        <span className="tabular text-base font-semibold text-ink">{text.token}</span>
        <span className="flex flex-wrap items-center gap-1.5">
          <PriorityBadge priority={item.priority} label={text.priority} />
          {text.redFlags && <RedFlagCount flags={text.redFlags} />}
        </span>
      </span>
      <span>
        <span className="block text-base font-medium text-ink">{text.name}</span>
        <span className="block text-ink-soft">{[text.details, text.language].filter(Boolean).join(', ')}</span>
      </span>
      <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className={text.problemMissing ? 'text-ink-soft' : 'text-ink'}>{text.problem}</span>
        <span className="tabular text-ink-soft">{text.timeWithLabel}</span>
      </span>
      {showDoctor && <span className="text-ink-soft">{text.doctorWithLabel}</span>}
      {text.assignment && (
        <span className={text.mine ? 'font-medium text-ink' : 'text-ink-soft'}>{text.assignment}</span>
      )}
    </Link>
  )
}
