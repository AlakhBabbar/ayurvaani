import { Skeleton } from '@/components/ui/Skeleton'
import { useT } from '@/hooks/useT'
import type { QueueStatus } from '@/types'
import { QueueTableFrame } from './QueueTableFrame'

interface QueueSkeletonProps {
  status: QueueStatus
}

const ROWS = Array.from({ length: 5 }, (_, index) => index)

/** Loading placeholder in the shape of the table (from `md`) and of the stacked list (below). */
export function QueueSkeleton({ status }: QueueSkeletonProps) {
  const { t } = useT('doctorQueue')
  const showDoctor = status !== 'waiting'

  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">{t('queue.loading')}</span>
      <QueueTableFrame status={status} className="hidden md:block">
        {ROWS.map((row) => (
          <tr key={row} aria-hidden className="border-t border-line">
            <td className="px-4 py-3"><Skeleton className="h-5 w-12" /></td>
            <td className="px-4 py-3">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="mt-1.5 h-4 w-24" />
            </td>
            <td className="px-4 py-3"><Skeleton className="h-5 w-28" /></td>
            <td className="px-4 py-3"><Skeleton className="h-6 w-20 rounded-full" /></td>
            <td className="hidden px-4 py-3 lg:table-cell"><Skeleton className="h-5 w-16" /></td>
            <td className="px-4 py-3"><Skeleton className="h-5 w-14" /></td>
            {showDoctor && <td className="px-4 py-3"><Skeleton className="h-5 w-24" /></td>}
          </tr>
        ))}
      </QueueTableFrame>
      <ul aria-hidden className="flex flex-col gap-2 md:hidden">
        {ROWS.map((row) => (
          <li key={row} className="flex flex-col gap-2 rounded-card border border-line bg-surface px-4 py-3">
            <div className="flex items-center justify-between">
              <Skeleton className="h-6 w-14" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-32" />
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-20" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
