import type { ComponentProps, ReactNode } from 'react'
import { buttonStyles, type ButtonSize, type ButtonVariant } from './buttonStyles'
import { Spinner } from './Spinner'

export interface ButtonProps extends ComponentProps<'button'> {
  /** Defaults to `primary`. Only one primary button per screen. */
  variant?: ButtonVariant
  /** `lg` is the patient-facing bottom action, `md` (default) everything else. */
  size?: ButtonSize
  /** Shows a spinner in place of the leading icon and blocks presses. */
  loading?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  fullWidth?: boolean
}

/** The standard button. Label text wraps rather than overflowing. Defaults to `type="button"`. */
export function Button({
  variant,
  size,
  loading = false,
  leadingIcon,
  trailingIcon,
  fullWidth,
  className,
  disabled,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const lead = loading ? <Spinner /> : leadingIcon
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonStyles({ variant, size, fullWidth, className })}
      {...rest}
    >
      {lead && (
        <span aria-hidden className="inline-flex shrink-0">
          {lead}
        </span>
      )}
      <span>{children}</span>
      {trailingIcon && (
        <span aria-hidden className="inline-flex shrink-0">
          {trailingIcon}
        </span>
      )}
    </button>
  )
}
