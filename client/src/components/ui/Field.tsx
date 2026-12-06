import type { ReactNode } from 'react'
import { WarningCircleIcon } from '@phosphor-icons/react'
import { cx } from './cx'

export interface FieldProps {
  /** Id of the control, so the visible label points at it. */
  controlId: string
  label: string
  hint?: string
  hintId?: string
  error?: string
  errorId?: string
  className?: string
  children: ReactNode
}

/** Label above, control, then hint and error lines. The frame used by TextField and TextArea. */
export function Field({ controlId, label, hint, hintId, error, errorId, className, children }: FieldProps) {
  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <label htmlFor={controlId} className="text-base font-medium text-ink">
        {label}
      </label>
      {children}
      {hint && (
        <p id={hintId} className="text-base text-ink-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="flex items-start gap-2 text-base text-danger">
          <WarningCircleIcon size={20} aria-hidden className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
