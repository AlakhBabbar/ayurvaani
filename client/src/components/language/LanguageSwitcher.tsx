import { useState } from 'react'
import { TranslateIcon } from '@phosphor-icons/react'
import { IconButton } from '@/components/ui/IconButton'
import { Sheet } from '@/components/ui/Sheet'
import { useLanguage } from '@/hooks/useLanguage'
import { useT } from '@/hooks/useT'
import type { LanguageCode } from '@/types'
import { LanguageList } from './LanguageList'

export interface LanguageSwitcherProps {
  className?: string
}

/** Header button that opens a sheet with every language. Choosing one applies it and closes the sheet. */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { t } = useT('common')
  const { language, setLanguage } = useLanguage()
  const [open, setOpen] = useState(false)

  function choose(code: LanguageCode) {
    setLanguage(code)
    setOpen(false)
  }

  return (
    <>
      <IconButton
        label={t('action.changeLanguage')}
        icon={<TranslateIcon size={24} />}
        onClick={() => setOpen(true)}
        className={className}
      />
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
