import { WarningCircleIcon } from '@phosphor-icons/react'

export interface InlineErrorProps {
  message: string
}

/** Soft-tinted callout failure message placed next to the action that failed. Announced to screen readers. */
export function InlineError({ message }: InlineErrorProps) {
  return (
    <p
      role="alert"
      className="flex items-start gap-2.5 rounded-xl border border-red-200/80 bg-red-50/80 px-3.5 py-2.5 text-sm leading-relaxed text-red-800"
    >
      <WarningCircleIcon size={20} weight="duotone" aria-hidden className="mt-0.5 shrink-0 text-red-600" />
      <span>{message}</span>
    </p>
  )
}
