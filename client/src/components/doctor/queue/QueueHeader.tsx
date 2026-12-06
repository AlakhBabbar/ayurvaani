import { useState } from 'react'
import { useT } from '@/hooks/useT'
import { formatDate, formatTime } from '@/utils/datetime'

interface QueueHeaderProps {
  /** When the list last arrived from the server (ms), or 0 before it has. */
  updatedAt: number
}

/** Page title with today's date beside it, and when the list was last refreshed. */
export function QueueHeader({ updatedAt }: QueueHeaderProps) {
  const { t } = useT('doctorQueue')
  const [openedAt] = useState(() => new Date())
  const today = updatedAt > 0 ? new Date(updatedAt) : openedAt

  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h1 className="text-xl font-semibold text-ink">{t('queue.title')}</h1>
        <p className="text-sm text-ink-soft">{formatDate(today)}</p>
      </div>
      {updatedAt > 0 && (
        <p className="tabular text-sm text-ink-soft">
          {t('queue.updated', { time: formatTime(new Date(updatedAt).toISOString()) })}
        </p>
      )}
    </div>
  )
}
