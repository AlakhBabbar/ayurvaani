import type { ComponentProps, ReactNode } from 'react'
import { buttonVariantClasses, pressableClasses, type ButtonVariant } from './buttonStyles'
import { cx } from './cx'

export interface IconButtonProps extends Omit<ComponentProps<'button'>, 'children' | 'aria-label'> {
  /** Spoken name of the button, becomes `aria-label`. */
  label: string
  /** The icon, about 24px. Directional icons should carry `rtl:-scale-x-100`. */
  icon: ReactNode
  /** Defaults to `ghost`. */
  variant?: ButtonVariant
  /** `lg` (default) is 48px for patient screens, `md` is 44px for the doctor desk. */
  size?: 'md' | 'lg'
}

/** Round icon-only button. Used for back, close, speak and listen. */
export function IconButton({
  label,
  icon,
  variant = 'ghost',
  size = 'lg',
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full',
        pressableClasses,
        // A ghost icon sits next to text, so it takes the text colour rather than brand.
        variant === 'ghost' ? 'text-ink hover:bg-sunken' : buttonVariantClasses[variant],
        size === 'lg' ? 'size-12' : 'size-11',
        className,
      )}
      {...rest}
    >
      <span aria-hidden className="inline-flex">
        {icon}
      </span>
    </button>
  )
}
