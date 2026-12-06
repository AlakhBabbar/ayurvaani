import { useId, type ComponentProps } from 'react'
import { cx } from './cx'
import { Field } from './Field'
import { fieldControlClasses, fieldDescriptionIds } from './fieldStyles'

export interface TextAreaProps extends Omit<ComponentProps<'textarea'>, 'className'> {
  /** Visible label above the box. */
  label: string
  /** One short helper line under the box. */
  hint?: string
  /** Error text. Also marks the box `aria-invalid`. */
  error?: string
  /** Classes for the outer wrapper (layout). */
  className?: string
  /** Classes for the textarea itself. */
  inputClassName?: string
}

/** Multi-line text input with label, hint and error. Four rows by default, grows by dragging. */
export function TextArea({
  label,
  hint,
  error,
  className,
  inputClassName,
  id,
  'aria-describedby': ariaDescribedBy,
  rows = 4,
  ...rest
}: TextAreaProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const { hintId, errorId, describedBy } = fieldDescriptionIds(inputId, hint, error, ariaDescribedBy)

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
      <textarea
        id={inputId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={fieldControlClasses(cx('resize-y', inputClassName))}
        {...rest}
      />
    </Field>
  )
}
