import type { ShowIf } from '../../../types'

/**
 * Builds a showIf. A function rather than a literal so the question objects can stay
 * `as const` (which would make `anyOf` read-only) and still satisfy ScriptQuestion.
 */
export function showIf(questionId: string, ...anyOf: string[]): ShowIf {
  return { questionId, anyOf }
}

/** The "None of these" option every danger-sign question ends with. */
export const NONE_OPTION = {
  id: 'none',
  labelKey: 'common.none',
  icon: 'XCircle',
  exclusive: true,
} as const

export const YES_NO_NOT_SURE = [
  { id: 'yes', labelKey: 'common.yes', icon: 'CheckCircle' },
  { id: 'no', labelKey: 'common.no', icon: 'XCircle' },
  { id: 'not_sure', labelKey: 'common.not_sure', icon: 'Question' },
] as const
