import type { CSSProperties } from 'react'
import { CheckIcon } from '@phosphor-icons/react'
import { pressableClasses } from '@/components/ui/buttonStyles'
import { cx } from '@/components/ui/cx'
import type { LanguageInfo } from '@/constants/languages'

export interface LanguageTileProps {
  language: LanguageInfo
  selected: boolean
  onSelect: () => void
  style?: CSSProperties
}

/**
 * One language as a radio tile: its own name in its own script, the English name under it.
 * Same visual rules as OptionTile (heavier brand border, tint and a check when selected).
 */
export function LanguageTile({ language, selected, onSelect, style }: LanguageTileProps) {
  const { tag, dir, nativeName, englishName } = language
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      style={style}
      className={cx(
        'flex min-h-16 w-full items-center gap-3 rounded-control text-start text-ink',
        pressableClasses,
        // The selected border is 1px heavier, so padding shrinks by 1px to keep the size steady.
        selected
          ? 'border-2 border-brand bg-brand-soft px-[15px] py-[9px]'
          : 'border border-line bg-surface px-4 py-2.5 hover:border-line-strong',
      )}
    >
      <span className="flex min-w-0 flex-1 flex-col">
        {/* Inline spans carry the script's lang and dir; the block keeps the page's alignment. */}
        <span className="text-lg font-medium leading-snug">
          <span lang={tag} dir={dir}>
            {nativeName}
          </span>
        </span>
        {englishName !== nativeName && (
          <span className="text-base leading-snug text-ink-soft">
            <span lang="en" dir="ltr">
              {englishName}
            </span>
          </span>
        )}
      </span>
      <span
        aria-hidden
        className={cx(
          'inline-flex size-6 shrink-0 items-center justify-center rounded-full',
          selected ? 'bg-brand text-on-brand' : 'border-2 border-line-strong',
        )}
      >
        {selected && <CheckIcon size={16} weight="bold" className="motion-pop" />}
      </span>
    </button>
  )
}
