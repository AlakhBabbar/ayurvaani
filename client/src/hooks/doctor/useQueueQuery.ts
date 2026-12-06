import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { QUEUE_STATUSES } from '@/constants/app'
import { paths, type QueueQuery } from '@/routes/paths'
import type { QueueStatus } from '@/types'

/** The queue screen's view, read from the address. */
export interface QueueView {
  status: QueueStatus
  page: number
  /** Only visits this doctor has opened. Always false on the `waiting` tab, where nobody is assigned yet. */
  mine: boolean
}

export interface QueueQueryResult extends QueueView {
  /** Address of the queue with `change` applied to the current view. */
  hrefFor: (change: QueueQuery) => string
}

const DEFAULT_STATUS: QueueStatus = 'waiting'

function parseStatus(value: string | null): QueueStatus {
  return QUEUE_STATUSES.find((status) => status === value) ?? DEFAULT_STATUS
}

function parsePage(value: string | null): number {
  if (value === null || !/^\d{1,6}$/.test(value)) return 1
  return Math.max(1, Number(value))
}

function parseMine(value: string | null): boolean {
  return value === '1' || value === 'true'
}

/**
 * Reads `?status=&page=&mine=` into a valid view (anything unreadable falls back to the
 * default) and builds links to other views of the queue.
 */
export function useQueueQuery(): QueueQueryResult {
  const [params] = useSearchParams()
  const status = parseStatus(params.get('status'))
  const page = parsePage(params.get('page'))
  const mine = status !== 'waiting' && parseMine(params.get('mine'))

  const hrefFor = useCallback(
    (change: QueueQuery) => {
      const next = { status, page, mine, ...change }
      return paths.doctorQueue({ ...next, mine: next.status !== 'waiting' && next.mine })
    },
    [status, page, mine],
  )

  return useMemo(() => ({ status, page, mine, hrefFor }), [status, page, mine, hrefFor])
}
