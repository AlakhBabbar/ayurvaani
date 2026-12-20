import type { ComponentProps, ReactNode } from 'react'
import { CheckIcon } from '@phosphor-icons/react'
import { pressableClasses } from './buttonStyles'
import { cx } from './cx'

export interface OptionTileProps
  extends Omit<ComponentProps<'button'>, 'children' | 'onSelect' | 'role' | 'aria-checked'> {
  label: string
  /** Picture for the choice, e.g. a 32px duotone Phosphor icon. */
  icon?: ReactNode
  selected: boolean
  /** Called on tap. In `multi` mode the screen toggles the value itself. */
  onSelect: () => void
  /** `single` renders as a radio (wrap the list in `role="radiogroup"`), `multi` as a checkbox (`role="group"`). */
  mode: 'single' | 'multi'
}

/**
 * Big tappable answer tile. Selected shows a heavier brand border, a tint and a check mark on
 * the end side, so it never relies on colour alone. Fills its column in a list or a grid.
 */
export function OptionTile({
  label,
  icon,
  selected,
  onSelect,
  mode,
  className,
  ...rest
}: OptionTileProps) {
  return (
    <button
      type="button"
      role={mode === 'single' ? 'radio' : 'checkbox'}
      aria-checked={selected}
      onClick={onSelect}
      className={cx(
        'flex min-h-16 w-full items-center gap-3 rounded-control text-start text-lg font-medium leading-snug text-ink',
        pressableClasses,
        // The selected border is 1px heavier, so padding shrinks by 1px to keep the size steady.
        selected
          ? 'border-2 border-[#1f4e46] bg-gradient-to-br from-[#ebf4f1]/80 to-[#fdf2f5]/60 px-[15px] py-[11px] shadow-sm'
          : 'border border-line bg-surface px-4 py-3 hover:border-[#b55d73]/40 hover:bg-[#fdf2f5]/40',
        className,
      )}
      {...rest}
    >
      {icon && (
        <span aria-hidden className="inline-flex shrink-0 text-brand-strong">
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1">{label}</span>
      <span
        aria-hidden
        className={cx(
          'inline-flex size-6 shrink-0 items-center justify-center rounded-full',
          selected ? 'bg-brand text-on-brand' : 'border-2 border-line-strong',
        )}
      >
        {selected && <CheckIcon size={16} weight="bold" className="motion-pop" />}
      </span>
    </button>
  )
}
