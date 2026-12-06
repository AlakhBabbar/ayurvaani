import { WarningIcon } from '@phosphor-icons/react'
import { cx } from '@/components/ui/cx'
import { useT } from '@/hooks/useT'
import type { RedFlag } from '@/types'

export interface RedFlagAlertProps {
  redFlags: RedFlag[]
  className?: string
}

/** The warning signs found in the answers, at the top of the case sheet. Danger tones when any is an emergency. */
export function RedFlagAlert({ redFlags, className }: RedFlagAlertProps) {
  const { t } = useT('doctorVisit')
  const emergency = redFlags.some((flag) => flag.severity === 'emergency')

  return (
    <section
      role="status"
      className={cx(
        'flex flex-col gap-2 rounded-card border p-4 sm:p-5',
        emergency ? 'border-danger-line bg-danger-soft' : 'border-warn-line bg-warn-soft',
        className,
      )}
    >
      <h2 className={cx('text-base font-semibold', emergency ? 'text-danger' : 'text-warn')}>{t('alert.title')}</h2>
      <ul className="flex flex-col gap-1.5">
        {redFlags.map((flag) => (
          <li key={flag.ruleId} className="flex items-start gap-2 text-base text-ink">
            <WarningIcon
              size={20}
              aria-hidden
              className={cx('mt-0.5 shrink-0', emergency ? 'text-danger' : 'text-warn')}
            />
            <span>{flag.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
