import { FlagIcon } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/Badge'
import type { QueueRowText } from '@/hooks/doctor/useQueueRowText'

interface RedFlagCountProps {
  flags: NonNullable<QueueRowText['redFlags']>
}

/** Small count of warning signs next to the priority. Hovering shows the first one; screen readers hear it. */
export function RedFlagCount({ flags }: RedFlagCountProps) {
  return (
    // `relative` lifts it above a row's stretched link, so the hover title still shows.
    <Badge tone="danger" icon={<FlagIcon size={16} weight="fill" />} title={flags.firstLabel} className="relative">
      <span aria-hidden className="tabular">
        {flags.count}
      </span>
      <span className="sr-only">{flags.description}</span>
    </Badge>
  )
}
