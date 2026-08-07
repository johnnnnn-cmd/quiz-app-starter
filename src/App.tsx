import { useEffect, useState } from "react";
import questions from "./data/questions";
import { ProgressBar } from "./components/ProgressBar";
import { Timer } from "./components/Timer";
import "./App.css";

const TIME_PER_QUESTION = 15;

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [skippedQuestions, setSkippedQuestions] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const questionCount = questions.length;
  const questionNumber = currentQuestionIndex + 1;
  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    setSelectedOptionIndex(null);
  }, [currentQuestionIndex]);

  if (questionCount === 0) {
    return (
      <div className="app">
        <div className="quiz-shell">
          <h1>Quiz App</h1>
          <p>No questions are available. Add questions to src/data/questions.ts.</p>
        </div>
      </div>
    );
  }

  const goToNextQuestion = () => {
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex >= questionCount) {
      setQuizFinished(true);
      return;
    }
    setCurrentQuestionIndex(nextIndex);
  };

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedOptionIndex(optionIndex);
    window.setTimeout(goToNextQuestion, 400);
  };

  const handleTimeout = () => {
    setSkippedQuestions((count) => count + 1);
    goToNextQuestion();
  };

  return (
    <div className="app">
      <div className="quiz-shell">
        <header className="quiz-header">
          <div className="quiz-title">Quiz App</div>
          <div className="quiz-summary">
            <span className="quiz-summary__item">
              Question {questionNumber} of {questionCount}
            </span>
            <span className="quiz-summary__item">
              {skippedQuestions} skipped
            </span>
          </div>
          <Timer
            duration={TIME_PER_QUESTION}
            onExpire={handleTimeout}
            isActive={!quizFinished}
            resetKey={currentQuestionIndex}
          />
          <ProgressBar current={currentQuestionIndex} total={questionCount} />
        </header>

        {quizFinished ? (
          <section className="quiz-end">
            <h2>Quiz complete</h2>
            <p>You answered {questionCount - skippedQuestions} questions before the quiz ended.</p>
          </section>
        ) : (
          <section className="question-panel">
            <div className="question-panel__prompt">
              <h2>{currentQuestion.question}</h2>
            </div>
            <div className="question-panel__options">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={option}
                  className={`option-button ${
                    selectedOptionIndex === index ? "option-button--selected" : ""
                  }`}
                  onClick={() => handleOptionSelect(index)}
                  disabled={selectedOptionIndex !== null}
                >
                  {option}
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default App;
