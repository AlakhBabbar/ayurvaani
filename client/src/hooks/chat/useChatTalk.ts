import { useState } from 'react'
import type { VoiceState } from '@/components/voice/VoiceOrb'
import { CHAT_MESSAGE_MAX_LENGTH } from '@/constants/app'
import { useLanguage } from '@/hooks/useLanguage'
import { useReadAloud } from '@/hooks/useReadAloud'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import type { ChatMessage, LanguageCode } from '@/types'
import { useChat } from './useChat'

/**
 * Everything the talk-or-type screen does: the conversation, the text being typed, the
 * microphone, reading replies aloud, and which state the voice picture is in.
 */
export function useChatTalk(visitId: string) {
  const { language, setLanguage } = useLanguage()
  const { chat, send } = useChat(visitId)
  const [draft, setDraft] = useState('')
  // The message whose listen button was pressed; otherwise the newest reply is the one speaking.
  const [chosenId, setChosenId] = useState<string | null>(null)

  const messages = chat.data?.messages ?? []
  const lastReply = messages.findLast((message) => message.role === 'assistant')
  const voice = useReadAloud(lastReply?.text ?? null)
  const speakingId = voice.speaking ? (chosenId ?? lastReply?.id ?? null) : null

  const submit = (text: string, heard: LanguageCode | null = null) => {
    const clean = text.trim().slice(0, CHAT_MESSAGE_MAX_LENGTH)
    if (!clean || send.isPending) return
    voice.stop()
    setChosenId(null)
    setDraft('')
    send.mutate(
      { text: clean, language: heard ?? language },
      {
        // The reply follows the patient's language; so do the screen and the voice.
        onSuccess: (turn) => {
          if (turn.language !== language) setLanguage(turn.language)
        },
        // Keep what they wrote or said, so they can send it again.
        onError: () => setDraft((current) => current || clean),
      },
    )
  }

  const mic = useSpeechRecognition({ language: 'auto', onResult: submit })

  const toggleMic = () => {
    if (mic.listening) {
      mic.stop()
      return
    }
    voice.stop()
    mic.start()
  }

  const listenTo = (message: ChatMessage) => {
    if (voice.speaking && speakingId === message.id) {
      voice.stop()
      return
    }
    setChosenId(message.id)
    voice.speak(message.text, message.language)
  }

  let voiceState: VoiceState = 'idle'
  if (mic.listening) voiceState = 'listening'
  else if (mic.transcribing || send.isPending) voiceState = 'thinking'
  else if (voice.speaking) voiceState = 'speaking'

  return {
    chat,
    messages,
    progress: chat.data?.progress ?? null,
    /** The message on its way, shown greyed until the reply comes. */
    pendingText: send.isPending ? (send.variables?.text ?? null) : null,
    sendError: send.isPending ? null : send.error,
    busy: send.isPending || mic.transcribing,
    draft,
    setDraft,
    submit,
    mic,
    toggleMic,
    voice,
    speakingId,
    listenTo,
    voiceState,
    getLevel: voiceState === 'listening' ? mic.getLevel : voice.getLevel,
  }
}
