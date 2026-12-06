import { Link } from 'react-router'
import { PriorityBadge } from '@/components/ui/PriorityBadge'
import { cx } from '@/components/ui/cx'
import type { QueueRowText } from '@/hooks/doctor/useQueueRowText'
import { paths } from '@/routes/paths'
import type { VisitListItem } from '@/types'
import { RedFlagCount } from './RedFlagCount'

interface QueueTableRowProps {
  item: VisitListItem
  text: QueueRowText
  showDoctor: boolean
}

/**
 * One patient in the table. The link on the name stretches over the whole row, so the row is
 * clickable while assistive tech still finds a single link.
 */
export function QueueTableRow({ item, text, showDoctor }: QueueTableRowProps) {
  return (
    <tr className="relative border-t border-line align-top transition-colors hover:bg-sunken has-[a:focus-visible]:bg-sunken">
      <td className="tabular px-4 py-3 font-semibold whitespace-nowrap text-ink">{text.token}</td>
      <td className="px-4 py-3">
        <Link
          to={paths.doctorVisit(item.id)}
          className="font-medium text-ink after:absolute after:inset-0 after:content-['']"
        >
          {text.name}
        </Link>
        {text.details && <p className="text-sm text-ink-soft">{text.details}</p>}
        {text.assignment && (
          <p className={cx('text-sm', text.mine ? 'font-medium text-ink' : 'text-ink-soft')}>{text.assignment}</p>
        )}
      </td>
      <td className={cx('px-4 py-3', text.problemMissing ? 'text-ink-soft' : 'text-ink')}>{text.problem}</td>
      <td className="px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <PriorityBadge priority={item.priority} label={text.priority} />
          {text.redFlags && <RedFlagCount flags={text.redFlags} />}
        </div>
      </td>
      <td className="hidden px-4 py-3 text-ink-soft lg:table-cell">{text.language}</td>
      <td className="tabular px-4 py-3 whitespace-nowrap text-ink-soft">{text.time}</td>
      {showDoctor && <td className="px-4 py-3 text-ink-soft">{text.doctor}</td>}
    </tr>
  )
}
