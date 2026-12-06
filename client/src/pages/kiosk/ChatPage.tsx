import { useState } from 'react'
import { useParams } from 'react-router'
import { ChatComposer } from '@/components/chat/ChatComposer'
import { ChatHeader } from '@/components/chat/ChatHeader'
import { ChatMessages } from '@/components/chat/ChatMessages'
import { ChatSkeleton } from '@/components/chat/ChatSkeleton'
import { VisitLoadError } from '@/components/finish/VisitLoadError'
import { BottomBar } from '@/components/ui/BottomBar'
import { Button } from '@/components/ui/Button'
import { ErrorState } from '@/components/ui/ErrorState'
import { Screen } from '@/components/ui/Screen'
import { VoiceOrb } from '@/components/voice/VoiceOrb'
import { useChatTalk } from '@/hooks/chat/useChatTalk'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'
import { isApiError, isNetworkError } from '@/services/api'

/** Talk or type: the patient says things in their own words and the assistant asks what is left. */
export default function ChatPage() {
  const visitId = useParams().visitId ?? ''
  const { t, ready } = useT('chat')
  const common = useT('common')
  const navigate = useAppNavigate()
  const talk = useChatTalk(visitId)
  const { chat, progress, voice, mic } = talk

  // Once open, a language change mid-conversation shows English text for a moment, not a skeleton.
  const [opened, setOpened] = useState(false)
  if (!opened && ready && common.ready && chat.data) setOpened(true)

  const openSteps = () => navigate(paths.intake(visitId))
  const header = (
    <ChatHeader
      onBack={() => navigate(paths.mode(visitId), { direction: 'back' })}
      progress={progress}
      soundSupported={voice.supported}
      muted={voice.muted}
      onToggleMuted={voice.toggleMuted}
    />
  )

  if (chat.isError && !chat.data) {
    const unavailable = isApiError(chat.error, 503) || isApiError(chat.error, 409)
    return (
      <Screen header={header} className="justify-center">
        {unavailable ? (
          <ErrorState title={t('load.unavailable')} actionLabel={t('action.useButtons')} onAction={openSteps} />
        ) : (
          <VisitLoadError error={chat.error} onRetry={() => void chat.refetch()} />
        )}
      </Screen>
    )
  }
  if (!opened) return <ChatSkeleton />

  let sendError: string | null = null
  const failure = talk.sendError
  if (isNetworkError(failure)) sendError = common.t('error.offline')
  else if (isApiError(failure, 429)) sendError = t('send.busy')
  else if (isApiError(failure, 503)) sendError = t('send.unavailable')
  else if (isApiError(failure, 409)) sendError = t('send.limit')
  else if (failure) sendError = common.t('error.generic')

  const primary = progress?.complete ? (
    <>
      <p className="text-base text-ink-soft">{t('complete.message')}</p>
      <Button size="lg" fullWidth onClick={() => navigate(paths.review(visitId))}>
        {t('action.checkAnswers')}
      </Button>
    </>
  ) : (
    <ChatComposer
      draft={talk.draft}
      onDraft={talk.setDraft}
      onSend={() => talk.submit(talk.draft)}
      mic={mic}
      onMic={talk.toggleMic}
      busy={talk.busy}
      sendError={sendError}
    />
  )

  return (
    <div className="flex h-dvh flex-col">
      {header}
      <div className="flex shrink-0 justify-center px-5 pt-1">
        <VoiceOrb state={talk.voiceState} getLevel={talk.getLevel} className="size-36 md:size-52" />
      </div>
      <main className="vt-page min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-4">
        <ChatMessages
          messages={talk.messages}
          pendingText={talk.pendingText}
          canListen={voice.supported}
          speakingId={talk.speakingId}
          onListen={talk.listenTo}
        />
      </main>
      <BottomBar
        primary={primary}
        secondary={
          <Button variant="ghost" fullWidth onClick={openSteps} disabled={talk.busy}>
            {t('action.useButtons')}
          </Button>
        }
      />
    </div>
  )
}
