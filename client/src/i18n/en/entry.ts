/** Text for the welcome, name and consent screens. English is the source; other languages are generated from it. */
export const entryStrings = {
  'welcome.title': 'Choose your language',
  'name.title': 'What is your name?',
  'name.helper': 'The doctor will call you by this name.',
  'name.label': 'Your name',
  'name.voiceHint': 'You can also say your name.',
  'consent.title': 'Before we start, {name}',
  'consent.pointQuestions': 'We will ask you some questions about your health.',
  'consent.pointPrivate': 'Only your doctor and the hospital staff will see your answers.',
  'consent.pointSkip': 'You can skip any question you do not want to answer.',
  'consent.agree': 'I agree, start',
  'consent.decline': 'No, go back',
} as const

export type EntryStringKey = keyof typeof entryStrings
