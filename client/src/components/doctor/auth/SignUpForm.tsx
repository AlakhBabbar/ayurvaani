import { useState, type FormEvent } from 'react'
import { InlineError } from '@/components/entry/InlineError'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/TextField'
import { NAME_MAX_LENGTH } from '@/constants/app'
import { EMAIL_MAX_LENGTH, PASSWORD_MAX_LENGTH } from '@/constants/doctorProfile'
import { useAuthRequestError } from '@/hooks/doctor/useAuthRequestError'
import { useDoctorSignUp } from '@/hooks/mutations/useDoctorSession'
import { useT } from '@/hooks/useT'
import {
  EMPTY_SIGN_UP,
  isValid,
  toSignupBody,
  validateSignUp,
  type FormErrors,
  type SetSignUpField,
  type SignUpDraft,
  type SignUpField,
} from '@/utils/doctorAuthForm'
import { PasswordField } from './PasswordField'
import { SignUpProfileFields } from './SignUpProfileFields'

/**
 * The account (name, email, password) and the practice questions used to route patients.
 * Every problem shows under its own field; on success the page moves on to the queue.
 */
export function SignUpForm() {
  const { t } = useT('doctorAuth')
  const signUp = useDoctorSignUp()
  const server = useAuthRequestError(signUp.error)
  const [draft, setDraft] = useState<SignUpDraft>(EMPTY_SIGN_UP)
  const [errors, setErrors] = useState<FormErrors<SignUpField>>({})

  const set: SetSignUpField = (field, value) => {
    setDraft((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (signUp.error) signUp.reset()
  }

  const errorFor = (field: SignUpField): string | undefined => {
    const key = errors[field]
    return key ? t(key) : server.fields[field]
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateSignUp(draft)
    setErrors(found)
    if (!isValid(found) || signUp.isPending) return
    signUp.mutate(toSignupBody(draft))
  }

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-8">
      <section className="flex flex-col gap-6">
        <h2 className="text-lg font-semibold text-ink">{t('signUp.accountHeading')}</h2>
        <TextField
          label={t('field.name')}
          name="name"
          autoComplete="name"
          autoFocus
          required
          maxLength={NAME_MAX_LENGTH}
          value={draft.name}
          onChange={(event) => set('name', event.target.value)}
          error={errorFor('name')}
        />
        <TextField
          label={t('field.email')}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="username"
          required
          maxLength={EMAIL_MAX_LENGTH}
          value={draft.email}
          onChange={(event) => set('email', event.target.value)}
          error={errorFor('email')}
        />
        <PasswordField
          label={t('field.password')}
          name="password"
          autoComplete="new-password"
          required
          maxLength={PASSWORD_MAX_LENGTH}
          hint={t('field.passwordHint')}
          value={draft.password}
          onChange={(event) => set('password', event.target.value)}
          error={errorFor('password')}
        />
      </section>
      <SignUpProfileFields draft={draft} set={set} errorFor={errorFor} />
      <div className="flex flex-col gap-3">
        <Button type="submit" fullWidth loading={signUp.isPending}>
          {t('signUp.submit')}
        </Button>
        {server.message && <InlineError message={server.message} />}
      </div>
    </form>
  )
}
