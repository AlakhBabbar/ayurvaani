import { useState, type FormEvent } from 'react'
import { InlineError } from '@/components/entry/InlineError'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/TextField'
import { EMAIL_MAX_LENGTH, PASSWORD_MAX_LENGTH } from '@/constants/doctorProfile'
import { useAuthRequestError } from '@/hooks/doctor/useAuthRequestError'
import { useDoctorSignIn } from '@/hooks/mutations/useDoctorSession'
import { useT } from '@/hooks/useT'
import { isValid, validateSignIn, type FormErrors } from '@/utils/doctorAuthForm'
import { PasswordField } from './PasswordField'

/**
 * Email and password. On success the session is stored, and the sign-in page, seeing a
 * doctor, moves on to the queue.
 */
export function SignInForm() {
  const { t } = useT('doctorAuth')
  const signIn = useDoctorSignIn()
  const server = useAuthRequestError(signIn.error)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FormErrors<'email' | 'password'>>({})

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateSignIn(email, password)
    setErrors(found)
    if (!isValid(found) || signIn.isPending) return
    signIn.mutate({ email: email.trim(), password })
  }

  function edited(field: 'email' | 'password') {
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (signIn.error) signIn.reset()
  }

  const errorFor = (field: 'email' | 'password') => {
    const key = errors[field]
    return key ? t(key) : server.fields[field]
  }

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-6">
      <TextField
        label={t('field.email')}
        name="email"
        type="email"
        inputMode="email"
        autoComplete="username"
        autoFocus
        required
        maxLength={EMAIL_MAX_LENGTH}
        value={email}
        onChange={(event) => {
          setEmail(event.target.value)
          edited('email')
        }}
        error={errorFor('email')}
      />
      <PasswordField
        label={t('field.password')}
        name="password"
        autoComplete="current-password"
        required
        maxLength={PASSWORD_MAX_LENGTH}
        value={password}
        onChange={(event) => {
          setPassword(event.target.value)
          edited('password')
        }}
        error={errorFor('password')}
      />
      <div className="flex flex-col gap-3">
        <Button type="submit" fullWidth loading={signIn.isPending}>
          {t('signIn.submit')}
        </Button>
        {server.message && <InlineError message={server.message} />}
      </div>
    </form>
  )
}
