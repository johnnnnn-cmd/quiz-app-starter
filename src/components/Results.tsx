type ResultsProps = {
  score: number;
  totalQuestions: number;
  restartQuiz: () => void;
};

function Results({
  score,
  totalQuestions,
  restartQuiz,
}: ResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const passed = percentage >= 50;

  let emoji = "😢";
  let message = "Keep Practicing!";

  if (percentage >= 80) {
    emoji = "🏆";
    message = "Excellent!";
  } else if (percentage >= 60) {
    emoji = "😊";
    message = "Good Job!";
  } else if (percentage >= 50) {
    emoji = "🙂";
    message = "You Passed!";
  }

  return (
    <div className="results">
      <h1>Quiz Complete!</h1>

      <div className="emoji">{emoji}</div>

      <h2>
        {score} / {totalQuestions}
      </h2>

      <p>Percentage: {percentage}%</p>

      <h3>{passed ? "🎉 Passed" : "❌ Failed"}</h3>

      <p>{message}</p>

      <button onClick={restartQuiz}>Restart Quiz</button>
    </div>
  );
}

export default Results;