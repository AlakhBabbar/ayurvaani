import { WarningCircleIcon } from '@phosphor-icons/react'

export interface InlineErrorProps {
  message: string
}

/** One-line failure message placed next to the action that failed. Announced to screen readers. */
export function InlineError({ message }: InlineErrorProps) {
  return (
    <p role="alert" className="flex items-start gap-2 text-base text-danger">
      <WarningCircleIcon size={20} aria-hidden className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </p>
  )
}
