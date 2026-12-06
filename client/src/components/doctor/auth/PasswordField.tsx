import { useId, useState, type ComponentProps } from 'react'
import { EyeIcon, EyeSlashIcon } from '@phosphor-icons/react'
import { Field } from '@/components/ui/Field'
import { IconButton } from '@/components/ui/IconButton'
import { fieldControlClasses, fieldDescriptionIds } from '@/components/ui/fieldStyles'
import { useT } from '@/hooks/useT'

export interface PasswordFieldProps extends Omit<ComponentProps<'input'>, 'type' | 'className'> {
  label: string
  hint?: string
  error?: string
  /** `current-password` to sign in, `new-password` to sign up. */
  autoComplete: 'current-password' | 'new-password'
}

/** Password input with an eye button inside it that shows or hides what was typed. */
export function PasswordField({ label, hint, error, id, ...rest }: PasswordFieldProps) {
  const { t } = useT('doctorAuth')
  const autoId = useId()
  const inputId = id ?? autoId
  const [visible, setVisible] = useState(false)
  const { hintId, errorId, describedBy } = fieldDescriptionIds(inputId, hint, error, undefined)

  return (
    <Field controlId={inputId} label={label} hint={hint} hintId={hintId} error={error} errorId={errorId}>
      <div className="relative">
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={fieldControlClasses('pe-14')}
          {...rest}
        />
        <IconButton
          size="md"
          label={t('password.show')}
          aria-pressed={visible}
          aria-controls={inputId}
          icon={visible ? <EyeSlashIcon size={20} /> : <EyeIcon size={20} />}
          onClick={() => setVisible((shown) => !shown)}
          className="absolute end-1 top-1/2 -translate-y-1/2"
        />
      </div>
    </Field>
  )
}
