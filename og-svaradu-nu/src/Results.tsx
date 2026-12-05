type ResultsProps = {
  correctCount: number
  totalQuestions: number
  onRestart: () => void
}

export default function Results({
  correctCount,
  totalQuestions,
  onRestart,
}: ResultsProps) {
  return (
    <section>
      <h1>Niðurstöður</h1>
      <p>Rétt svör: {correctCount}</p>
      <p>Röng svör: {totalQuestions - correctCount}</p>

      <button type="button" onClick={onRestart}>
        Reyna aftur
      </button>
    </section>
  )
}