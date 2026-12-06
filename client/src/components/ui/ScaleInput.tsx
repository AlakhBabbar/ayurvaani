import { useRef, type KeyboardEvent } from 'react'
import { cx } from './cx'

export interface ScaleInputProps {
  /** Spoken name of the whole scale (the question). */
  label: string
  min: number
  max: number
  value: number | null
  onChange: (value: number) => void
  /** Words under the low end, e.g. "No pain". */
  minLabel: string
  /** Words under the high end, e.g. "Worst pain". */
  maxLabel: string
  className?: string
}

/**
 * Pick a whole number from `min` to `max`. A radio group: one tab stop, arrow keys move and
 * select, Home and End jump. More than six numbers wrap into two rows so each target stays
 * about 48px wide on a 360px phone.
 */
export function ScaleInput({ label, min, max, value, onChange, minLabel, maxLabel, className }: ScaleInputProps) {
  const groupRef = useRef<HTMLDivElement>(null)
  const numbers = Array.from({ length: max - min + 1 }, (_, i) => min + i)
  const columns = numbers.length > 6 ? Math.ceil(numbers.length / 2) : numbers.length
  const tabStop = value ?? min

  function select(next: number) {
    const clamped = Math.min(max, Math.max(min, next))
    onChange(clamped)
    groupRef.current?.querySelector<HTMLButtonElement>(`[data-value="${clamped}"]`)?.focus()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    const step: Record<string, number> = {
      ArrowRight: rtl ? -1 : 1,
      ArrowLeft: rtl ? 1 : -1,
      ArrowDown: 1,
      ArrowUp: -1,
    }
    if (event.key in step) select(current + step[event.key])
    else if (event.key === 'Home') select(min)
    else if (event.key === 'End') select(max)
    else return
    event.preventDefault()
  }

  return (
    <div className={cx('flex flex-col gap-3', className)}>
      <div
        ref={groupRef}
        role="radiogroup"
        aria-label={label}
        className="grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {numbers.map((n) => {
          const selected = n === value
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={selected}
              data-value={n}
              tabIndex={n === tabStop ? 0 : -1}
              onClick={() => onChange(n)}
              onKeyDown={(event) => handleKeyDown(event, n)}
              className={cx(
                'tabular flex min-h-14 items-center justify-center rounded-control border text-lg',
                'transition-transform duration-100 ease-out select-none active:scale-[0.98]',
                selected
                  ? 'border-brand bg-brand font-semibold text-on-brand'
                  : 'border-line-strong bg-surface font-medium text-ink hover:bg-sunken',
              )}
            >
              {n}
            </button>
          )
        })}
      </div>
      <div aria-hidden className="flex justify-between gap-4 text-base text-ink-soft">
        <span>{minLabel}</span>
        <span className="text-end">{maxLabel}</span>
      </div>
    </div>
  )
}
