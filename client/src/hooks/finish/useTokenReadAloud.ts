import { useReadAloud } from '@/hooks/useReadAloud'
import { useT } from '@/hooks/useT'
import type { Visit } from '@/types'

/**
 * Reads the token and the message of the token screen aloud once both are ready.
 * Pass null while the visit or the text is still loading.
 */
export function useTokenReadAloud(visit: Visit | null) {
  const { t } = useT('finish')
  const message =
    visit?.priority === 'routine'
      ? [t('done.routine.message'), t('done.routine.note')]
      : [t('done.help.message'), t('done.help.note')]
  const text = visit?.token ? [t('done.speech', { token: spokenToken(visit.token) }), ...message].join(' ') : null
  return useReadAloud(text)
}

/** "A-042" becomes "A 42", which a voice reads as a letter and a number. */
function spokenToken(token: string): string {
  const match = /^([A-Za-z]+)-?(\d+)$/.exec(token)
  return match ? `${match[1]} ${Number(match[2])}` : token
}
