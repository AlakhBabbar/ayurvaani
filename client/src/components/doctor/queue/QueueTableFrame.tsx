import type { ReactNode } from 'react'
import { cx } from '@/components/ui/cx'
import { useT } from '@/hooks/useT'
import type { QueueStatus } from '@/types'

interface QueueTableFrameProps {
  status: QueueStatus
  /** The `<tr>` rows. */
  children: ReactNode
  className?: string
}

/** The queue table from `md` up: caption, quiet header row, and the rows it is given. */
export function QueueTableFrame({ status, children, className }: QueueTableFrameProps) {
  const { t } = useT('doctorQueue')
  const common = useT('common')
  const waiting = status === 'waiting'
  const headClass = 'px-4 py-2.5 text-start font-medium'

  return (
    <div className={cx('overflow-hidden rounded-card border border-line bg-surface', className)}>
      <table className="w-full text-sm">
        <caption className="sr-only">{common.t(`status.${status}`)}</caption>
        <thead className="bg-canvas text-ink-soft">
          <tr>
            <th scope="col" className={headClass}>{t('column.token')}</th>
            <th scope="col" className={headClass}>{t('column.patient')}</th>
            <th scope="col" className={headClass}>{t('column.problem')}</th>
            <th scope="col" className={headClass}>{t('column.priority')}</th>
            <th scope="col" className={cx(headClass, 'hidden lg:table-cell')}>{t('column.language')}</th>
            <th scope="col" className={headClass}>{waiting ? t('column.waiting') : t('column.checkedIn')}</th>
            {!waiting && <th scope="col" className={headClass}>{t('column.doctor')}</th>}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}
