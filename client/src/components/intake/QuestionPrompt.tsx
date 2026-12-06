import { SectionArt } from '@/components/illustrations/SectionArt'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { useT } from '@/hooks/useT'
import type { IntakeSection } from '@/types'

export interface QuestionPromptProps {
  headingId: string
  prompt: string
  hint?: string
  /** Shown as a quiet line above the question when this question opens a new section. */
  section: IntakeSection | null
  /** False when the device cannot speak: the listen button is hidden. */
  speechSupported: boolean
  speaking: boolean
  onListen: () => void
}

/** The question as the screen heading, its hint, and a button to hear it again. */
export function QuestionPrompt({
  headingId,
  prompt,
  hint,
  section,
  speechSupported,
  speaking,
  onListen,
}: QuestionPromptProps) {
  const common = useT('common')
  return (
    <div className="flex flex-col gap-3">
      {section && (
        <p className="motion-rise flex items-center gap-3 text-base font-medium text-ink-soft">
          <SectionArt section={section} className="size-10 shrink-0" />
          <span>{common.t(`section.${section}`)}</span>
        </p>
      )}
      <div className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h1 id={headingId} className="text-2xl font-semibold text-ink md:text-3xl">
            {prompt}
          </h1>
          {hint && <p className="text-base text-ink-soft">{hint}</p>}
        </div>
        {speechSupported && (
          <SpeakButton speaking={speaking} label={common.t('action.listen')} onClick={onListen} />
        )}
      </div>
    </div>
  )
}
