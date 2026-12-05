import type { QuizQuestion } from './questions'

type QuestionProps = {
  question: QuizQuestion
  questionNumber: number
  totalQuestions: number
  selectedIndex: number | null
  onSelect: (index: number) => void
  onContinue: () => void
}

export default function Question({
  question,
  questionNumber,
  totalQuestions,
  selectedIndex,
  onSelect,
  onContinue,
}: QuestionProps) {
  const hasAnswered = selectedIndex !== null
  const isLastQuestion = questionNumber === totalQuestions

  return (
    <section>
      <p>Spurning {questionNumber} af {totalQuestions}</p>
      <h2>{question.question}</h2>

      {question.options.map((option, index) => {
        let className = 'answer'

        if (hasAnswered && index === question.correctIndex) {
          className += ' answer--correct'
        } else if (index === selectedIndex) {
          className += ' answer--incorrect'
        }

        return (
          <button
            key={option}
            type="button"
            className={className}
            disabled={hasAnswered}
            onClick={() => onSelect(index)}
          >
            {option}
          </button>
        )
      })}

      {hasAnswered && (
        <p>
          <strong>
            {selectedIndex === question.correctIndex ? 'Rétt!' : 'Rangt!'}
          </strong>{' '}
          {question.explanation}
        </p>
      )}

      <button type="button" disabled={!hasAnswered} onClick={onContinue}>
        {isLastQuestion ? 'Sjá niðurstöður' : 'Næsta spurning'}
      </button>
    </section>
  )
}