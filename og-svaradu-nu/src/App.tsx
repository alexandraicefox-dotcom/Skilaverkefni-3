import { useState } from 'react'
import Question from './Question'
import Results from './Results'
import { questions } from './questions'
import './App.css'

export default function App() {
  const [hasStarted, setHasStarted] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [showResults, setShowResults] = useState(false)

  const currentQuestion = questions[questionIndex]

  function handleContinue() {
    if (selectedIndex === null) return

    if (selectedIndex === currentQuestion.correctIndex) {
      setCorrectCount((count) => count + 1)
    }

    if (questionIndex === questions.length - 1) {
      setShowResults(true)
    } else {
      setQuestionIndex((index) => index + 1)
      setSelectedIndex(null)
    }
  }

  function handleRestart() {
    setQuestionIndex(0)
    setSelectedIndex(null)
    setCorrectCount(0)
    setShowResults(false)
  }

  if (!hasStarted) {
    return (
      <main>
        <h1>Átta klassískar gátur</h1>
        <p>Hversu mörgum nærðu rétt?</p>
        <p>Og svaraðu nú!</p>

        <button type="button" onClick={() => setHasStarted(true)}>
          Byrja
        </button>
      </main>
    )
  }

  if (showResults) {
    return (
      <main>
        <Results
          correctCount={correctCount}
          totalQuestions={questions.length}
          onRestart={handleRestart}
        />
      </main>
    )
  }

  return (
    <main>
      <Question
        question={currentQuestion}
        questionNumber={questionIndex + 1}
        totalQuestions={questions.length}
        selectedIndex={selectedIndex}
        onSelect={setSelectedIndex}
        onContinue={handleContinue}
      />
    </main>
  )
}

