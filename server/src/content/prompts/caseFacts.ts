import type { Answer, Visit } from '../../types'

/** An answer's English display. Free text is put into English when it is saved. */
export function displayAnswer(answer: Answer): string {
  return answer.display
}

/**
 * The facts sent to the model: age, sex, the English question and answer pairs, and the notes
 * the assistant kept while talking with the patient. Deliberately leaves out the patient's name
 * and every other identifier.
 */
export function describeCase(
  visit: Visit,
  answers: readonly Answer[],
  notes: readonly string[] = [],
): string {
  const { age, sex } = visit.patient
  const lines = [
    `Age: ${age ?? 'not given'}`,
    `Sex: ${sex ?? 'not given'}`,
    '',
    'Answers so far (section | question | answer):',
    ...answers
      .filter((answer) => answer.display.trim() !== '')
      .map((answer) => `- ${answer.section} | ${answer.prompt} | ${displayAnswer(answer)}`),
  ]
  if (notes.length > 0) {
    lines.push('', 'Other things the patient said:', ...notes.map((note) => `- ${note}`))
  }
  return lines.join('\n')
}
