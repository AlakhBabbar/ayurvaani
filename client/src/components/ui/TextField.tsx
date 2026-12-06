import { useId, type ComponentProps, type ReactNode } from 'react'
import { Field } from './Field'
import { fieldControlClasses, fieldDescriptionIds } from './fieldStyles'

export interface TextFieldProps extends Omit<ComponentProps<'input'>, 'className'> {
  /** Visible label above the input. */
  label: string
  /** One short helper line under the input. */
  hint?: string
  /** Error text. Also marks the input `aria-invalid`. */
  error?: string
  /** Control shown beside the input on the end side, e.g. a MicButton. */
  trailing?: ReactNode
  /** Classes for the outer wrapper (layout). */
  className?: string
  /** Classes for the input itself. */
  inputClassName?: string
}

/** Single-line text input with label, hint and error, wired up for assistive tech. */
export function TextField({
  label,
  hint,
  error,
  trailing,
  className,
  inputClassName,
  id,
  'aria-describedby': ariaDescribedBy,
  type = 'text',
  ...rest
}: TextFieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const { hintId, errorId, describedBy } = fieldDescriptionIds(inputId, hint, error, ariaDescribedBy)

  const input = (
    <input
      id={inputId}
      type={type}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy}
      className={fieldControlClasses(inputClassName)}
      {...rest}
    />
  )

  return (
    <Field
      controlId={inputId}
      label={label}
      hint={hint}
      hintId={hintId}
      error={error}
      errorId={errorId}
      className={className}
    >
      {trailing ? (
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">{input}</div>
          {trailing}
        </div>
      ) : (
        input
      )}
    </Field>
  )
}
