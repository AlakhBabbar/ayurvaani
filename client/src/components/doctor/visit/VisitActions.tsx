import { ArrowUUpLeftIcon, CheckIcon, StethoscopeIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/Button'
import { cx } from '@/components/ui/cx'
import type { VisitActionsState } from '@/hooks/doctor/useVisitActions'
import { useT } from '@/hooks/useT'
import type { Visit } from '@/types'
import { formatTime } from '@/utils/datetime'

export interface VisitActionsProps {
  visit: Visit
  /** The signed-in doctor holds this visit. */
  heldByMe: boolean
  actions: VisitActionsState
  className?: string
}

/** What the doctor can do with the visit now, or who has it. */
export function VisitActions({ visit, heldByMe, actions, className }: VisitActionsProps) {
  const { t } = useT('doctorVisit')
  const { running, error, run } = actions
  const busy = running !== null

  function statusLine(): string | null {
    if (visit.status === 'waiting' && visit.doctorName) {
      return heldByMe ? t('actions.assignedToMe') : t('actions.assignedTo', { name: visit.doctorName })
    }
    if (visit.status === 'in_consultation') {
      if (heldByMe) return visit.startedAt ? t('actions.startedByMe', { time: formatTime(visit.startedAt) }) : null
      return visit.doctorName ? t('actions.withDoctor', { name: visit.doctorName }) : t('actions.withOtherDoctor')
    }
    if (visit.status === 'completed' && visit.completedAt) {
      const time = formatTime(visit.completedAt)
      return visit.doctorName ? t('actions.completedBy', { time, name: visit.doctorName }) : t('actions.completed', { time })
    }
    return null
  }

  const line = statusLine()

  return (
    <div className={cx('flex flex-col gap-3', className)}>
      {line && <p className="text-base text-ink-soft">{line}</p>}
      {visit.assignmentReason && <p className="text-sm text-ink-soft">{visit.assignmentReason}</p>}
      {visit.status === 'waiting' && (
        <Button
          fullWidth
          leadingIcon={<StethoscopeIcon size={20} />}
          loading={running === 'start'}
          disabled={busy}
          onClick={() => run('start')}
        >
          {t('actions.start')}
        </Button>
      )}
      {visit.status === 'in_consultation' && heldByMe && (
        <>
          <Button
            fullWidth
            leadingIcon={<CheckIcon size={20} />}
            loading={running === 'complete'}
            disabled={busy}
            onClick={() => run('complete')}
          >
            {t('actions.complete')}
          </Button>
          <Button
            variant="ghost"
            fullWidth
            leadingIcon={<ArrowUUpLeftIcon size={20} />}
            loading={running === 'return'}
            disabled={busy}
            onClick={() => run('return')}
          >
            {t('actions.return')}
          </Button>
        </>
      )}
      {error && (
        <p role="alert" className="flex items-start gap-2 text-sm text-danger">
          <WarningCircleIcon size={20} aria-hidden className="shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
