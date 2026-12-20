import { useState } from 'react'
import { TranslateIcon } from '@phosphor-icons/react'
import { Sheet } from '@/components/ui/Sheet'
import { cx } from '@/components/ui/cx'
import { LANGUAGES } from '@/constants/languages'
import { useLanguage } from '@/hooks/useLanguage'
import { useT } from '@/hooks/useT'
import type { LanguageCode } from '@/types'
import { LanguageList } from './LanguageList'

export interface LanguageSwitcherProps {
  className?: string
}

/** Header pill button that opens a sheet with every language. Choosing one applies it and closes the sheet. */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { t } = useT('common')
  const { language, setLanguage } = useLanguage()
  const [open, setOpen] = useState(false)
  const activeLanguage = LANGUAGES.find((item) => item.code === language)

  function choose(code: LanguageCode) {
    setLanguage(code)
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        aria-label={t('action.changeLanguage')}
        onClick={() => setOpen(true)}
        className={cx(
          'inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-sm font-medium text-ink shadow-xs',
          'transition-all duration-150 ease-out hover:border-brand-line hover:bg-brand-soft/60 active:scale-[0.98]',
          className,
        )}
      >
        <TranslateIcon size={18} weight="duotone" aria-hidden className="shrink-0 text-brand" />
        <span className="whitespace-nowrap">{activeLanguage?.nativeName ?? language.toUpperCase()}</span>
      </button>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={t('action.changeLanguage')}
        closeLabel={t('action.close')}
      >
        <LanguageList value={language} onSelect={choose} label={t('action.changeLanguage')} className="pb-4" />
      </Sheet>
    </>
  )
}
