import type { LanguageCode, VisitListQuery } from '@/types'

/** Every react-query key in the app. Invalidate by the broader keys (e.g. `queryKeys.visits.all`). */
export const queryKeys = {
  health: ['health'] as const,
  translations: (lang: LanguageCode, namespace: string, sourceHash: string) =>
    ['translations', lang, namespace, sourceHash] as const,
  intakeScript: (lang: LanguageCode) => ['intakeScript', lang] as const,
  visits: {
    all: ['visits'] as const,
    lists: ['visits', 'list'] as const,
    list: (query: VisitListQuery) => ['visits', 'list', query] as const,
    counts: ['visits', 'counts'] as const,
    detail: (visitId: string) => ['visits', 'detail', visitId] as const,
    chat: (visitId: string) => ['visits', 'chat', visitId] as const,
  },
} as const
