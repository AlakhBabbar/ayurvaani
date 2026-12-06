/**
 * Limits of the talk-or-type intake. The AI service allows 8000 tokens a minute for the whole
 * app, so a normal turn should cost about 2500 to 3000 tokens in and at most 400 out: two or
 * three turns a minute then still leave room for the case-sheet call.
 */

/** Longest message a patient may send. Matches the longest free-text answer. */
export const CHAT_INPUT_MAX_CHARS = 600

/** Patient messages per visit. Past this the step-by-step screens are quicker for everyone. */
export const CHAT_MAX_PATIENT_MESSAGES = 30

/** Rough token count used for budgeting: English runs about 4 characters a token. */
export const CHARS_PER_TOKEN = 4

/** Once the un-summarised history is bigger than this, older messages are folded into the summary. */
export const CHAT_HISTORY_TOKEN_LIMIT = 1200

/** Messages kept word for word when the rest is folded into the summary. */
export const CHAT_KEEP_RECENT_MESSAGES = 4

/** The summary of older messages, about 120 words: enough for symptoms, times and corrections. */
export const CHAT_SUMMARY_MAX_CHARS = 800

/** The scratchpad of key facts: few and short, so it never crowds out the history. */
export const CHAT_MAX_NOTES = 12
export const CHAT_NOTE_MAX_CHARS = 160

/** Reply budget for the turn: the JSON with answers, notes and a two-sentence reply fits easily. */
export const CHAT_REPLY_MAX_TOKENS = 400

/** Reply budget for folding history: a 120-word summary in JSON. */
export const CHAT_COMPACT_MAX_TOKENS = 250

/** An optional question asked this many times without an answer is not asked again. */
export const CHAT_MAX_ASKS = 2

/** POST /chat calls allowed per caller per minute. */
export const CHAT_RATE_PER_MINUTE = 20

/** Fixed lines of the conversation, put into the patient's language once and stored. */
export const CHAT_FIXED_NAMESPACE = 'chatFixed'
export const CHAT_FIXED_LINES = {
  greeting:
    'Hello. Please tell me in your own words what is troubling you today. You can tell me many things at once.',
  closing: 'Thank you. I have what I need. Please check your answers on the next screen.',
} as const
