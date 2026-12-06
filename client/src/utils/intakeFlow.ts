import type { Answer, AnswerMap, AnswerValue, IntakeQuestion } from '@/types'

/** The questions to ask, in order, given the answers so far (drops questions whose `showIf` is not met). */
export function getVisibleQuestions(questions: IntakeQuestion[], answers: AnswerMap): IntakeQuestion[] {
  return questions.filter((question) => {
    if (!question.showIf) return true
    const { questionId, anyOf } = question.showIf
    const answer: AnswerValue | undefined = answers[questionId]
    return answer?.kind === 'choice' && answer.optionIds.some((id) => anyOf.includes(id))
  })
}

/** Turns the saved answers of a visit into a questionId -> value map. */
export function toAnswerMap(answers: Answer[]): AnswerMap {
  return Object.fromEntries(answers.map((answer) => [answer.questionId, answer.value]))
}
