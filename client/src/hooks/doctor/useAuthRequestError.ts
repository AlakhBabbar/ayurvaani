import { useT } from '@/hooks/useT'
import { isApiError, isNetworkError } from '@/services/api'

/** A failed sign-in or sign-up, split into problems for single fields and one message for the form. */
export interface AuthRequestError {
  /** Field name (as in the form, without "profile.") -> message. */
  fields: Record<string, string>
  /** Shown under the submit button when the problem is not about one field. */
  message: string | undefined
}

/** Turns a sign-in or sign-up error into text: 401 wrong details, 409 email taken, 429 too many tries. */
export function useAuthRequestError(error: unknown): AuthRequestError {
  const { t } = useT('doctorAuth')
  const common = useT('common')
  if (!error) return { fields: {}, message: undefined }
  if (isApiError(error, 409)) return { fields: { email: t('error.emailTaken') }, message: undefined }
  if (isApiError(error, 400) && Object.keys(error.fields).length > 0) {
    const fields = Object.fromEntries(
      Object.entries(error.fields).map(([path, text]) => [path.replace(/^profile\./, ''), text]),
    )
    return { fields, message: undefined }
  }
  if (isApiError(error, 401)) return { fields: {}, message: t('signIn.wrong') }
  if (isApiError(error, 429)) return { fields: {}, message: t('error.tooMany') }
  return { fields: {}, message: common.t(isNetworkError(error) ? 'error.offline' : 'error.generic') }
}
