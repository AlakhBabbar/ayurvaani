/** Text for the review, token and urgent-help screens. English is the source; other languages are generated from it. */
export const finishStrings = {
  'review.header': 'Your answers',
  'review.title': 'Please check your answers.',
  'review.helper': 'You can change any answer before you send it to the doctor.',
  'review.notAnswered': 'Not answered',
  'review.answer': 'Answer',
  'review.changeFor': 'Change: {question}',
  'review.answerFor': 'Answer: {question}',
  'review.send': 'Send to doctor',
  'review.missing': 'One question still needs your answer. Please answer it, then send again.',
  'review.goToMissing': 'Answer the question',
  'visit.missing.title': 'We could not find your visit.',
  'visit.missing.message': 'Please go to the start and begin again.',
  'done.title': 'Your token number',
  'done.speech': 'Your token number is {token}.',
  'done.routine.message': 'Please take a seat. The doctor will call your number.',
  'done.routine.note': 'Your answers have reached the doctor.',
  'done.help.message': 'Please go to the help desk now and show this number.',
  'done.help.note': 'Do not wait in the queue.',
  'done.finish': 'Finish',
} as const

export type FinishStringKey = keyof typeof finishStrings
