import { TextField } from '@/components/ui/TextField'
import { useT } from '@/hooks/useT'
import { readNumber } from '@/utils/intakeDraft'

export interface NumberAnswerProps {
  text: string
  min: number
  max: number
  onChange: (text: string) => void
  /** Pressing Enter on the keyboard; same as the Next button. */
  onEnter: () => void
}

/** A whole number typed with the number pad. Only digits are kept; out-of-range numbers get a kind note. */
export function NumberAnswer({ text, min, max, onChange, onEnter }: NumberAnswerProps) {
  const { t } = useT('intakeUi')
  const outOfRange = text !== '' && readNumber(text, min, max) === null
  return (
    <TextField
      label={t('number.label')}
      value={text}
      inputMode="numeric"
      autoComplete="off"
      maxLength={String(max).length + 1}
      error={outOfRange ? t('number.outOfRange', { min, max }) : undefined}
      onChange={(event) => onChange(event.target.value.replace(/\D/g, ''))}
      onKeyDown={(event) => {
        if (event.key === 'Enter') onEnter()
      }}
      className="motion-rise"
      inputClassName="tabular"
    />
  )
}
