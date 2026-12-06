import { ScaleInput } from '@/components/ui/ScaleInput'
import { useT } from '@/hooks/useT'

export interface ScaleAnswerProps {
  /** The question, as the spoken name of the scale. */
  label: string
  min: number
  max: number
  value: number | null
  onChange: (value: number) => void
}

/** A row of numbers from `min` to `max`, with words under the two ends. */
export function ScaleAnswer({ label, min, max, value, onChange }: ScaleAnswerProps) {
  const { t } = useT('intakeUi')
  return (
    <ScaleInput
      label={label}
      min={min}
      max={max}
      value={value}
      onChange={onChange}
      minLabel={t('scale.min')}
      maxLabel={t('scale.max')}
      className="motion-rise"
    />
  )
}
