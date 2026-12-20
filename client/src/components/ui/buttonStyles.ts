import { cx } from './cx'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'md' | 'lg'

/** Colour recipe per variant, shared by Button, IconButton and links styled as buttons. */
export const buttonVariantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-on-brand shadow-sm hover:bg-brand-hover hover:shadow-md active:shadow-sm',
  secondary:
    'border border-line-strong bg-surface text-ink shadow-xs hover:bg-sunken hover:border-ink-faint/50 hover:shadow-sm',
  ghost: 'text-brand-strong hover:bg-brand-soft/80',
  danger: 'bg-danger text-on-brand shadow-sm hover:bg-danger/90 hover:shadow-md active:shadow-sm',
}

/** Press feedback and disabled look shared by every button-like control. */
export const pressableClasses =
  'transition-all duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] select-none ' +
  // Disabled buttons keep pointer events so the not-allowed cursor shows; the browser blocks the click.
  'disabled:opacity-50 disabled:hover:translate-y-0 ' +
  'aria-disabled:pointer-events-none aria-disabled:opacity-50'

const sizeClasses: Record<ButtonSize, string> = {
  md: 'min-h-12 px-4 py-2 text-base',
  lg: 'min-h-14 px-6 py-3 text-lg',
}

export interface ButtonStyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
}

/**
 * Class string for anything that should look like a button, e.g.
 * `<Link className={buttonStyles({ variant: 'secondary' })} />`.
 */
export function buttonStyles({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cx(
    'inline-flex items-center justify-center gap-2 rounded-control text-center font-medium leading-snug',
    pressableClasses,
    buttonVariantClasses[variant],
    sizeClasses[size],
    fullWidth && 'w-full',
    className,
  )
}
