/** Text for the question screen itself: progress, voice, typing, follow-up loading. English is the source; other languages are generated from it. */
export const intakeUiStrings = {
  'progress.label': 'Question {current} of {total}',
  'scale.min': 'No trouble',
  'scale.max': 'Worst',
  'number.label': 'Type the number',
  'number.outOfRange': 'Please give a number from {min} to {max}.',
  'text.label': 'Your answer',
  'text.speakHint': 'Or tap the microphone and speak. We will write it for you.',
  'voice.sayAnswer': 'You can also say your answer.',
  'preparing.title': 'One moment. We are preparing a few more questions for you.',
  'missing.message': 'We could not open your questions. Please start again.',
} as const

export type IntakeUiStringKey = keyof typeof intakeUiStrings
