import {
  CheckCircleIcon,
  HourglassIcon,
  PencilSimpleIcon,
  StethoscopeIcon,
  XCircleIcon,
  type Icon,
} from '@phosphor-icons/react'
import type { VisitStatus } from '@/types'
import { Badge, type BadgeTone } from './Badge'

export interface StatusBadgeProps {
  status: VisitStatus
  /** Translated name of the status. */
  label: string
  className?: string
}

const look: Record<VisitStatus, { tone: BadgeTone; icon: Icon }> = {
  intake: { tone: 'neutral', icon: PencilSimpleIcon },
  waiting: { tone: 'neutral', icon: HourglassIcon },
  in_consultation: { tone: 'brand', icon: StethoscopeIcon },
  completed: { tone: 'neutral', icon: CheckCircleIcon },
  cancelled: { tone: 'neutral', icon: XCircleIcon },
}

/** Where a visit stands, as a small badge with an icon. */
export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const { tone, icon: StatusIcon } = look[status]
  return (
    <Badge tone={tone} icon={<StatusIcon size={16} />} className={className}>
      {label}
    </Badge>
  )
}
