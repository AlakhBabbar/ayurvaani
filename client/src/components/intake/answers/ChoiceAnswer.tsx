import type { CSSProperties } from 'react'
import { OptionTile } from '@/components/ui/OptionTile'
import { cx } from '@/components/ui/cx'
import type { IntakeOption } from '@/types'
import { findOptionIcon } from '../optionIcons'

/** Labels up to this many characters count as short enough to sit two to a row. */
const SHORT_LABEL = 14

export interface ChoiceAnswerProps {
  mode: 'single' | 'multi'
  options: IntakeOption[]
  selected: readonly string[]
  onPick: (optionId: string) => void
  /** Id of the question heading that names the group. */
  labelledBy: string
}

/**
 * Answer tiles for single and multi choice questions. One column on phones; two columns from
 * tablet width up when there are many options or every label is short (two columns on a phone
 * would leave each label about 45px wide).
 */
export function ChoiceAnswer({ mode, options, selected, onPick, labelledBy }: ChoiceAnswerProps) {
  const twoColumns = options.length > 6 || options.every((option) => option.label.length <= SHORT_LABEL)
  // When only some options have a picture, the rest keep the same space so the labels line up.
  const anyPicture = options.some((option) => findOptionIcon(option.icon))
  return (
    <div
      role={mode === 'single' ? 'radiogroup' : 'group'}
      aria-labelledby={labelledBy}
      className={cx('motion-stagger grid grid-cols-1 gap-2', twoColumns && 'sm:grid-cols-2')}
    >
      {options.map((option, index) => {
        const style: CSSProperties & { '--i': number } = { '--i': index }
        const Picture = findOptionIcon(option.icon)
        return (
          <OptionTile
            key={option.id}
            mode={mode}
            label={option.label}
            icon={
              Picture ? (
                <Picture size={32} weight="duotone" />
              ) : (
                anyPicture && <span className="size-8" />
              )
            }
            selected={selected.includes(option.id)}
            onSelect={() => onPick(option.id)}
            style={style}
          />
        )
      })}
    </div>
  )
}
