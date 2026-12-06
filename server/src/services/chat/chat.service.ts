import { randomUUID } from 'node:crypto'
import {
  CHAT_COMPACT_MAX_TOKENS,
  CHAT_FIXED_LINES,
  CHAT_FIXED_NAMESPACE,
  CHAT_MAX_PATIENT_MESSAGES,
  CHAT_REPLY_MAX_TOKENS,
  CHAT_SUMMARY_MAX_CHARS,
} from '../../constants/chat'
import {
  CHAT_COMPACT_PROMPT,
  CHAT_SYSTEM_PROMPT,
  describeCompaction,
  describeTurn,
} from '../../content/prompts/chat'
import type { ChatDoc, ChatMessageDoc } from '../../models/chat.model'
import { listAnswers } from '../../repositories/answers.repo'
import { getChat, saveChat, toChatMessage, toChatTranscript } from '../../repositories/chats.repo'
import type {
  AnswerValue,
  ChatState,
  ChatTranscript,
  ChatTurn,
  LanguageCode,
  SendChatBody,
} from '../../types'
import type { Actor } from '../../types/express'
import { conflict, rateLimited, unavailable } from '../../utils/errors'
import { now } from '../../utils/time'
import { getVisibleQuestions } from '../intake/flow'
import { chatJson, isLlmConfigured, LlmRateLimitError } from '../llm.service'
import { fromEnglish, toEnglish } from '../sarvam/translate'
import { translateEntries } from '../translation/translation.service'
import { saveVisitAnswer } from '../visits/answers.service'
import { loadOwnIntakeVisit } from '../visits/access'
import { toAnswerMap } from '../visits/rules'
import {
  chatProgress,
  compactReplySchema,
  countAsks,
  mergeNotes,
  openQuestions,
  pickAnswers,
  planCompaction,
  turnReplySchema,
} from './rules'

type FixedLine = keyof typeof CHAT_FIXED_LINES

/** A fixed line in the patient's language; English when it cannot be translated. */
async function fixedLine(language: LanguageCode, key: FixedLine): Promise<string> {
  try {
    const { entries } = await translateEntries(language, CHAT_FIXED_NAMESPACE, CHAT_FIXED_LINES)
    return entries[key]
  } catch (error) {
    console.error('Chat line could not be translated', error)
    return CHAT_FIXED_LINES[key]
  }
}

function message(
  role: ChatMessageDoc['role'],
  text: string,
  english: string,
  language: LanguageCode,
): ChatMessageDoc {
  return { id: randomUUID(), role, text, english, language, at: now() }
}

/** The visit's conversation, started with the greeting when there is none yet. */
async function loadOrStartChat(visitId: string, language: LanguageCode): Promise<ChatDoc> {
  const existing = await getChat(visitId)
  if (existing) return existing
  const greeting = await fixedLine(language, 'greeting')
  const chat: ChatDoc = {
    messages: [message('assistant', greeting, CHAT_FIXED_LINES.greeting, language)],
    language,
    summary: '',
    notes: [],
    historyStart: 0,
    askCounts: {},
    createdAt: now(),
    updatedAt: now(),
  }
  await saveChat(visitId, chat)
  return chat
}

/** The calling patient's conversation and how far it has got. */
export async function getChatState(actor: Actor, visitId: string): Promise<ChatState> {
  const visit = await loadOwnIntakeVisit(actor, visitId)
  const chat = await loadOrStartChat(visitId, visit.language)
  const answers = toAnswerMap(await listAnswers(visitId))
  return {
    messages: chat.messages.map(toChatMessage),
    progress: chatProgress(getVisibleQuestions(answers), answers, chat.askCounts),
    language: chat.language,
  }
}

/** The conversation as the doctor reads it, or null when the patient used the screens. */
export async function getChatTranscript(visitId: string): Promise<ChatTranscript | null> {
  const chat = await getChat(visitId)
  return chat ? toChatTranscript(chat) : null
}

/**
 * Folds older messages into the summary when the history is over budget. Never fails the turn:
 * when the model cannot help, the oldest messages are simply dropped from what it is sent.
 */
async function compactIfNeeded(visitId: string, chat: ChatDoc): Promise<ChatDoc> {
  const nextStart = planCompaction(chat.messages, chat.historyStart)
  if (nextStart === null) return chat
  let summary = chat.summary
  try {
    const reply = await chatJson({
      system: CHAT_COMPACT_PROMPT,
      user: describeCompaction(chat.summary, chat.messages.slice(chat.historyStart, nextStart)),
      schema: compactReplySchema,
      maxTokens: CHAT_COMPACT_MAX_TOKENS,
    })
    if (reply.summary) summary = reply.summary.slice(0, CHAT_SUMMARY_MAX_CHARS)
  } catch (error) {
    console.error(`Chat history of visit ${visitId} could not be summarised; oldest dropped`, error)
  }
  const compacted = { ...chat, summary, historyStart: nextStart }
  // Kept even if this turn fails, so a retry does not pay for the same summary again.
  await saveChat(visitId, compacted).catch((error: unknown) => {
    console.error(`Chat summary of visit ${visitId} could not be stored`, error)
  })
  return compacted
}

/**
 * One exchange: puts the patient's words into English, lets the model record what they answered
 * and ask for what is open, saves the valid answers and both messages. When the model is busy or
 * fails, nothing of the turn is stored so the patient can simply send again.
 */
export async function sendChatMessage(
  actor: Actor,
  visitId: string,
  body: SendChatBody,
): Promise<ChatTurn> {
  const visit = await loadOwnIntakeVisit(actor, visitId)
  if (!isLlmConfigured()) {
    throw unavailable('The assistant is not available. Please answer with the step-by-step screens.')
  }
  let chat = await loadOrStartChat(visitId, visit.language)
  const sent = chat.messages.filter((entry) => entry.role === 'patient').length
  if (sent >= CHAT_MAX_PATIENT_MESSAGES) {
    throw conflict('This conversation is long enough. Please finish with the step-by-step screens.')
  }

  const translated = await toEnglish(body.text, 'auto')
  const language = translated.language ?? body.language
  const saved = await listAnswers(visitId)
  const answers = toAnswerMap(saved)
  const visible = getVisibleQuestions(answers)
  const visibleIds = new Set(visible.map((question) => question.id))
  chat = await compactIfNeeded(visitId, chat)

  let reply
  try {
    reply = await chatJson({
      system: CHAT_SYSTEM_PROMPT,
      user: describeTurn({
        summary: chat.summary,
        notes: chat.notes,
        recorded: saved
          .filter((answer) => visibleIds.has(answer.questionId))
          .map((answer) => `${answer.questionId}: ${answer.display}`),
        open: openQuestions(visible, answers, chat.askCounts),
        recent: chat.messages.slice(chat.historyStart),
        message: translated.english,
      }),
      schema: turnReplySchema,
      maxTokens: CHAT_REPLY_MAX_TOKENS,
    })
  } catch (error) {
    if (error instanceof LlmRateLimitError) {
      throw rateLimited('The assistant is busy. Please try again in a moment.')
    }
    console.error(`Chat turn failed for visit ${visitId}`, error)
    throw unavailable('The assistant could not answer. Please try again.')
  }

  // One bad answer never fails the turn: it is skipped and the model will ask again.
  const after: Record<string, AnswerValue> = { ...answers }
  for (const { questionId, value } of pickAnswers(reply.answers, answers)) {
    try {
      await saveVisitAnswer(actor, visitId, questionId, value)
      after[questionId] = value
    } catch (error) {
      console.error(`Chat answer to ${questionId} was not saved for visit ${visitId}`, error)
    }
  }
  const nowVisible = getVisibleQuestions(after)
  // Asks of this reply are counted after deciding, so a question is done only once the patient had a turn to answer.
  const progress = chatProgress(nowVisible, after, chat.askCounts)
  const askCounts = countAsks(
    chat.askCounts,
    reply.asks,
    openQuestions(nowVisible, after, chat.askCounts),
  )

  const english = progress.complete ? CHAT_FIXED_LINES.closing : reply.reply
  const text = progress.complete
    ? await fixedLine(language, 'closing')
    : await fromEnglish(reply.reply, language)
  const patient = message('patient', body.text, translated.english, language)
  const assistant = message('assistant', text, english, language)
  // Kept simple: two turns sent at the same moment can overwrite each other; a transaction would fix it.
  await saveChat(visitId, {
    ...chat,
    messages: [...chat.messages, patient, assistant],
    language,
    notes: mergeNotes(chat.notes, reply.notes),
    askCounts,
    updatedAt: now(),
  })
  return {
    patient: toChatMessage(patient),
    assistant: toChatMessage(assistant),
    progress,
    language,
  }
}
