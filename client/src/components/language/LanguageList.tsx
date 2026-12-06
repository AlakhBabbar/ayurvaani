import type { CSSProperties } from 'react'
import { cx } from '@/components/ui/cx'
import { LANGUAGES } from '@/constants/languages'
import type { LanguageCode } from '@/types'
import { LanguageTile } from './LanguageTile'

export interface LanguageListProps {
  value: LanguageCode
  onSelect: (code: LanguageCode) => void
  /** Id of the visible heading that names the group. */
  labelledBy?: string
  /** Spoken name of the group when there is no heading to point at. */
  label?: string
  className?: string
}

/** All the languages as a two-column radio grid. Used on the welcome screen and in the language sheet. */
export function LanguageList({ value, onSelect, labelledBy, label, className }: LanguageListProps) {
  return (
    <div
      role="radiogroup"
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      className={cx('motion-stagger grid grid-cols-2 gap-2', className)}
    >
      {LANGUAGES.map((language, index) => {
        const style: CSSProperties & { '--i': number } = { '--i': index }
        return (
          <LanguageTile
            key={language.code}
            language={language}
            selected={language.code === value}
            onSelect={() => onSelect(language.code)}
            style={style}
          />
        )
      })}
    </div>
  )
}
