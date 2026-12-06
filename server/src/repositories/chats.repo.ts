import type { ChatDoc, ChatMessageDoc } from '../models/chat.model'
import { chatsCol } from '../models/collections'
import type { ChatMessage, ChatTranscript } from '../types'
import { toIso } from '../utils/time'

/** The conversation of a visit, or null when the patient never opened it. */
export async function getChat(visitId: string): Promise<ChatDoc | null> {
  const snapshot = await chatsCol().doc(visitId).get()
  return snapshot.data() ?? null
}

/** Writes the whole conversation; one document per visit, so this simply replaces it. */
export async function saveChat(visitId: string, chat: ChatDoc): Promise<void> {
  await chatsCol().doc(visitId).set(chat)
}

export function toChatMessage(doc: ChatMessageDoc): ChatMessage {
  return {
    id: doc.id,
    role: doc.role,
    text: doc.text,
    english: doc.english,
    language: doc.language,
    at: toIso(doc.at),
  }
}

/** The English-only view the doctor reads. */
export function toChatTranscript(doc: ChatDoc): ChatTranscript {
  return {
    notes: doc.notes,
    messages: doc.messages.map((message) => ({
      id: message.id,
      role: message.role,
      english: message.english,
      at: toIso(message.at),
    })),
  }
}
