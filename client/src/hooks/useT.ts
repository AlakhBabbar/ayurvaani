import { useQuery } from '@tanstack/react-query'
import { useCallback, useMemo } from 'react'
import { queryKeys } from '@/hooks/queries/queryKeys'
import { useLanguage } from '@/hooks/useLanguage'
import { formatMessage } from '@/i18n/format'
import { ENGLISH_ONLY_NAMESPACES, SOURCE_STRINGS, type Namespace, type StringKey } from '@/i18n/en'
import { translate } from '@/services/api'
import { hashString } from '@/utils/hash'
import { isStringRecord, readStorage, removeStorageByPrefix, writeStorage } from '@/utils/storage'

/** What useT returns. */
export interface Translator<N extends Namespace> {
  /** Text for `key` in the current language, with `{placeholders}` filled from `values`. */
  t: (key: StringKey<N>, values?: Record<string, string | number>) => string
  /** False while a translation is loading; `t` then returns English, so show a skeleton instead. */
  ready: boolean
}

const storagePrefix = (lang: string, namespace: string) => `ayurvaani.text.${lang}.${namespace}.`

/**
 * Screen text for one namespace in the current language. A full translation is fetched once and
 * kept in localStorage. One with gaps (some text still in English) is used for this visit only,
 * so the next load asks again.
 */
export function useT<N extends Namespace>(namespace: N): Translator<N> {
  const { language } = useLanguage()
  const source: Readonly<Record<string, string>> = SOURCE_STRINGS[namespace]
  const englishOnly = language === 'en' || ENGLISH_ONLY_NAMESPACES.includes(namespace)
  const sourceHash = useMemo(() => hashString(JSON.stringify(source)), [source])
  const storageKey = `${storagePrefix(language, namespace)}${sourceHash}`

  const { data, isError } = useQuery({
    queryKey: queryKeys.translations(language, namespace, sourceHash),
    queryFn: async () => {
      const bundle = await translate({ lang: language, namespace, entries: { ...source } })
      if (bundle.complete) {
        writeStorage(storageKey, bundle.entries)
        // Older copies were made from English text that has since changed.
        removeStorageByPrefix(storagePrefix(language, namespace), storageKey)
      }
      return bundle.entries
    },
    initialData: () => readStorage(storageKey, isStringRecord) ?? undefined,
    enabled: !englishOnly,
    staleTime: Infinity,
    gcTime: Infinity,
  })

  const entries = englishOnly ? undefined : data
  const t = useCallback(
    (key: StringKey<N>, values?: Record<string, string | number>) =>
      formatMessage(entries?.[key] ?? source[key], values),
    [entries, source],
  )

  return { t, ready: englishOnly || entries !== undefined || isError }
}
