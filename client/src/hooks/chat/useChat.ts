import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/hooks/queries/queryKeys'
import { requireActor, useActor } from '@/hooks/useActor'
import { getChat, sendChat } from '@/services/api'
import type { ChatState, SendChatBody } from '@/types'

/**
 * The conversation of one visit and a way to send the next message. A sent turn is added to the
 * cached conversation, and the cached visit is refreshed, since the reply may have saved answers.
 */
export function useChat(visitId: string) {
  const actor = useActor('patient')
  const queryClient = useQueryClient()
  const key = queryKeys.visits.chat(visitId)

  const chat = useQuery({
    queryKey: key,
    queryFn: () => getChat(visitId, requireActor(actor)),
    enabled: actor !== null && visitId !== '',
  })

  const send = useMutation({
    mutationFn: (body: SendChatBody) => sendChat(visitId, body, requireActor(actor)),
    onSuccess: (turn) => {
      queryClient.setQueryData<ChatState>(
        key,
        (state) =>
          state && {
            messages: [...state.messages, turn.patient, turn.assistant],
            progress: turn.progress,
            language: turn.language,
          },
      )
      void queryClient.invalidateQueries({ queryKey: queryKeys.visits.detail(visitId) })
    },
  })

  return { chat, send }
}
