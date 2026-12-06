import { useId, useState, type FormEvent } from 'react'
import { NameSkeleton } from '@/components/entry/NameSkeleton'
import { NameVoice } from '@/components/entry/NameVoice'
import { LanguageSwitcher } from '@/components/language/LanguageSwitcher'
import { BottomBar } from '@/components/ui/BottomBar'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { Screen } from '@/components/ui/Screen'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { TextField } from '@/components/ui/TextField'
import { NAME_MAX_LENGTH } from '@/constants/app'
import { useRequestErrorText } from '@/hooks/entry/useRequestErrorText'
import { useCreatePatient } from '@/hooks/mutations/useCreatePatient'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useLanguage } from '@/hooks/useLanguage'
import { useReadAloud } from '@/hooks/useReadAloud'
import { useSession } from '@/hooks/useSession'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'

/** Asks the patient's name, typed or spoken, and registers them. */
export default function NamePage() {
  const { t, ready } = useT('entry')
  const common = useT('common')
  const { language } = useLanguage()
  const { patient } = useSession()
  const navigate = useAppNavigate()
  const createPatient = useCreatePatient()
  const formId = useId()
  // Coming back from the consent screen keeps the name already given.
  const [name, setName] = useState(() => patient?.name ?? '')
  const allReady = ready && common.ready
  const readAloud = useReadAloud(allReady ? t('name.title') : null)
  const errorText = useRequestErrorText(createPatient.error)
  const trimmed = name.trim()

  function changeName(next: string) {
    setName(next)
    createPatient.reset()
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!trimmed || createPatient.isPending) return
    // Same person stepping back and forward again: do not register them twice.
    if (patient && patient.name === trimmed) {
      navigate(paths.consent)
      return
    }
    createPatient.mutate({ name: trimmed, language }, { onSuccess: () => navigate(paths.consent) })
  }

  return (
    <Screen
      header={
        <PageHeader
          onBack={() => navigate(paths.welcome, { direction: 'back' })}
          backLabel={common.t('action.back')}
          trailing={<LanguageSwitcher />}
        />
      }
      footer={
        <BottomBar
          primary={
            <Button
              type="submit"
              form={formId}
              size="lg"
              fullWidth
              disabled={!trimmed}
              loading={!allReady || createPatient.isPending}
            >
              {allReady ? common.t('action.continue') : null}
            </Button>
          }
        />
      }
    >
      {allReady ? (
        <>
          <div className="flex items-start gap-3">
            <h1 className="min-w-0 flex-1 text-2xl font-semibold text-ink md:text-3xl">{t('name.title')}</h1>
            {readAloud.supported && (
              <SpeakButton
                speaking={readAloud.speaking}
                label={common.t('action.listen')}
                onClick={readAloud.speaking ? readAloud.stop : readAloud.replay}
              />
            )}
          </div>
          <p className="mt-2 text-base text-ink-soft">{t('name.helper')}</p>
          <form id={formId} onSubmit={submit} noValidate className="mt-8 flex flex-col gap-6">
            <TextField
              label={t('name.label')}
              value={name}
              onChange={(event) => changeName(event.target.value)}
              error={errorText}
              autoComplete="name"
              autoCapitalize="words"
              enterKeyHint="done"
              maxLength={NAME_MAX_LENGTH}
            />
            <NameVoice
              onHeard={(text) => changeName(text.slice(0, NAME_MAX_LENGTH))}
              onStart={readAloud.stop}
            />
          </form>
        </>
      ) : (
        <NameSkeleton />
      )}
    </Screen>
  )
}
