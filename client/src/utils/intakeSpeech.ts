const ENDS_SENTENCE = /[.?!।॥؟]$/u

function asSentence(text: string): string {
  const trimmed = text.trim()
  return ENDS_SENTENCE.test(trimmed) ? trimmed : `${trimmed}.`
}

/**
 * What is read aloud for a question: the prompt, the hint, then the choices. Commas between
 * the choices and full stops between the parts make the voice pause, for people who cannot read.
 */
export function questionSpeech(prompt: string, hint: string | undefined, choices: readonly string[]): string {
  const parts = [prompt, hint ?? '']
  if (choices.length > 0) parts.push(choices.map((choice) => choice.trim().replace(/[.,]$/, '')).join(', '))
  return parts
    .filter((part) => part.trim() !== '')
    .map(asSentence)
    .join(' ')
}
