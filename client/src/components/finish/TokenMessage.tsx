import { CheckCircleIcon } from '@phosphor-icons/react'
import { UrgentHelpArt } from '@/components/illustrations/UrgentHelpArt'
import { useT } from '@/hooks/useT'
import type { VisitPriority } from '@/types'

type TokenMessageProps = { priority: VisitPriority }

/**
 * What to do next. Routine visits wait for their number; anyone the checks flagged is sent to
 * the help desk at once. The reason is never shown to the patient.
 */
export function TokenMessage({ priority }: TokenMessageProps) {
  const { t } = useT('finish')

  if (priority !== 'routine') {
    return (
      <div
        role="status"
        className="flex w-full flex-col items-center gap-3 rounded-card border border-warn-line bg-warn-soft px-5 py-6 text-center"
      >
        <UrgentHelpArt className="w-28" />
        <p className="text-xl font-semibold text-warn">{t('done.help.message')}</p>
        <p className="text-lg font-medium text-warn">{t('done.help.note')}</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <p className="text-lg font-medium text-ink">{t('done.routine.message')}</p>
      <p className="flex items-center gap-2 text-base text-ink-soft">
        <CheckCircleIcon size={24} weight="duotone" aria-hidden className="shrink-0 text-brand" />
        {t('done.routine.note')}
      </p>
    </div>
  )
}
