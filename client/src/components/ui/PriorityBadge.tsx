import { ClockIcon, SirenIcon, WarningIcon, type Icon } from '@phosphor-icons/react'
import type { VisitPriority } from '@/types'
import { Badge, type BadgeTone } from './Badge'

export interface PriorityBadgeProps {
  priority: VisitPriority
  /** Translated name of the priority. */
  label: string
  className?: string
}

const look: Record<VisitPriority, { tone: BadgeTone; icon: Icon }> = {
  emergency: { tone: 'danger', icon: SirenIcon },
  urgent: { tone: 'warn', icon: WarningIcon },
  routine: { tone: 'neutral', icon: ClockIcon },
}

/** Priority of a visit, with its own icon so it does not rely on colour. */
export function PriorityBadge({ priority, label, className }: PriorityBadgeProps) {
  const { tone, icon: PriorityIcon } = look[priority]
  return (
    <Badge tone={tone} icon={<PriorityIcon size={16} weight="bold" />} className={className}>
      {label}
    </Badge>
  )
}
