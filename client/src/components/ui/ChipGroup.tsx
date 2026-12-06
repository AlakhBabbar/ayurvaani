import { useId } from 'react'
import { CheckIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { pressableClasses } from './buttonStyles'
import { cx } from './cx'

export interface ChipOption<T extends string> {
  value: T
  label: string
}

export interface ChipGroupProps<T extends string> {
  /** Question for the whole group, shown as the fieldset's legend. */
  legend: string
  hint?: string
  error?: string
  options: readonly ChipOption<T>[]
  value: readonly T[]
  onChange: (next: T[]) => void
  className?: string
}

/**
 * Pick-several question: real checkboxes in a fieldset, drawn as round chips. A picked chip
 * shows a check mark and a brand tint, so it never relies on colour alone.
 */
export function ChipGroup<T extends string>({
  legend,
  hint,
  error,
  options,
  value,
  onChange,
  className,
}: ChipGroupProps<T>) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined

  function toggle(option: T, checked: boolean) {
    onChange(checked ? [...value, option] : value.filter((entry) => entry !== option))
  }

  return (
    <fieldset
      aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
      className={cx('min-w-0', className)}
    >
      <legend className="text-base font-medium text-ink">{legend}</legend>
      <div className="mt-2 flex flex-col gap-2">
        {hint && (
          <p id={hintId} className="text-base text-ink-soft">
            {hint}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {options.map((option) => (
            <label
              key={option.value}
              className={cx(
                'inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-base leading-snug text-ink',
                'hover:border-line-strong has-checked:border-brand has-checked:bg-brand-soft has-checked:text-brand-strong',
                'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand',
                pressableClasses,
              )}
            >
              <input
                type="checkbox"
                className="peer sr-only"
                checked={value.includes(option.value)}
                onChange={(event) => toggle(option.value, event.target.checked)}
              />
              <CheckIcon size={16} weight="bold" aria-hidden className="hidden shrink-0 peer-checked:block" />
              {option.label}
            </label>
          ))}
        </div>
        {error && (
          <p id={errorId} className="flex items-start gap-2 text-base text-danger">
            <WarningCircleIcon size={20} aria-hidden className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </p>
        )}
      </div>
    </fieldset>
  )
}
