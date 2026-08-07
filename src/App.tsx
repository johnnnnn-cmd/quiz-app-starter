import { useEffect, useState } from "react";
import questions from "./data/questions";
import { ProgressBar } from "./components/ProgressBar";
import { Timer } from "./components/Timer";
import { useLocalStorage } from "./hooks/useLocalStorage";
import "./App.css";

type AnswerStatus = {
  answered: boolean;
  correct: boolean;
  selectedIndex: number | null;
};

const TIME_PER_QUESTION = 60;

function App() {
  const questionCount = questions.length;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [skippedQuestions, setSkippedQuestions] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Persisted score across reloads
  const [score, setScore] = useLocalStorage<number>("quiz-score", 0);
  // Persisted per-question answer statuses
  const [answerStatuses, setAnswerStatuses] = useLocalStorage<AnswerStatus[]>(
    "quiz-answers",
    Array.from({ length: questionCount }, () => ({ answered: false, correct: false, selectedIndex: null }))
  );

  const questionNumber = currentQuestionIndex + 1;
  const currentQuestion = questions[currentQuestionIndex];

  // When moving to another question, restore selection if already answered
  useEffect(() => {
    const status = answerStatuses[currentQuestionIndex];
    setSelectedOptionIndex(status ? status.selectedIndex : null);
  }, [currentQuestionIndex, answerStatuses]);

  // Keep the stored answerStatuses in sync with number of questions
  useEffect(() => {
    if (answerStatuses.length !== questionCount) {
      const next = Array.from({ length: questionCount }, (_, idx) =>
        answerStatuses[idx] ? answerStatuses[idx] : { answered: false, correct: false, selectedIndex: null }
      );
      setAnswerStatuses(next);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionCount]);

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

  const goToQuestion = (index: number) => {
    const idx = Math.max(0, Math.min(index, questionCount - 1));
    setCurrentQuestionIndex(idx);
    setSelectedOptionIndex(null);
    setQuizFinished(false);
  };

  const goToNextQuestion = () => {
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex >= questionCount) {
      setQuizFinished(true);
      return;
    }
    goToQuestion(nextIndex);
  };

  const prevQuestion = () => {
    if (currentQuestionIndex <= 0) return;
    goToQuestion(currentQuestionIndex - 1);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex + 1 >= questionCount) {
      setQuizFinished(true);
      return;
    }
    goToQuestion(currentQuestionIndex + 1);
  };

  const handleOptionSelect = (optionIndex: number) => {
    const already = answerStatuses[currentQuestionIndex];
    if (already && already.answered) {
      // Prevent re-answering the same question (avoid double-scoring)
      setSelectedOptionIndex(already.selectedIndex);
      return;
    }

    setSelectedOptionIndex(optionIndex);

    const isCorrect = optionIndex === currentQuestion.correctAnswer;

    // Persist answer status
    setAnswerStatuses((prev) => {
      const next = prev.slice();
      next[currentQuestionIndex] = { answered: true, correct: isCorrect, selectedIndex: optionIndex };
      return next;
    });

    // Update persisted score only if this question hasn't been answered yet
    if (!already || !already.answered) {
      if (isCorrect) setScore((s) => s + 1);
    }

    window.setTimeout(goToNextQuestion, 400);
  };

  const handleTimeout = () => {
    setSkippedQuestions((count) => count + 1);
    // mark as answered (but incorrect) so that navigation shows it as attempted
    setAnswerStatuses((prev) => {
      const next = prev.slice();
      next[currentQuestionIndex] = { answered: true, correct: false, selectedIndex: null };
      return next;
    });
    goToNextQuestion();
  };

  const clearAllStatuses = () => {
    setAnswerStatuses(Array.from({ length: questionCount }, () => ({ answered: false, correct: false, selectedIndex: null })));
  };

  const restartQuizKeepScore = () => {
    setCurrentQuestionIndex(0);
    setQuizFinished(false);
    setSelectedOptionIndex(null);
    setSkippedQuestions(0);
    clearAllStatuses();
  };

  const restartQuizResetScore = () => {
    setScore(0);
    restartQuizKeepScore();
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
            <span className="quiz-summary__item">{skippedQuestions} skipped</span>
            <span className="quiz-summary__item">Score: {score}</span>
          </div>
          <Timer
            duration={TIME_PER_QUESTION}
            onExpire={handleTimeout}
            isActive={!quizFinished}
            resetKey={currentQuestionIndex}
          />
          <ProgressBar current={currentQuestionIndex} total={questionCount} />
        </header>

        <div className="nav-panel" aria-label="Question navigation">
          <button className="nav-button" onClick={prevQuestion} disabled={currentQuestionIndex === 0}>
            ◀ Previous
          </button>

          <div className="nav-steps" role="tablist" aria-label="Jump to question">
            {questions.map((q, idx) => (
              <button
                key={q.id}
                className={`nav-step ${idx === currentQuestionIndex ? "nav-step--active" : ""}`}
                onClick={() => goToQuestion(idx)}
                aria-selected={idx === currentQuestionIndex}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <button
            className="nav-button"
            onClick={nextQuestion}
            disabled={currentQuestionIndex + 1 >= questionCount}
          >
            Next ▶
          </button>
        </div>

        {quizFinished ? (
          <section className="quiz-end">
            <h2>Quiz complete</h2>
            <p>
              You answered {score} correct out of {questionCount} questions. ({questionCount - skippedQuestions} attempted)
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 12 }}>
              <button className="option-button" onClick={restartQuizKeepScore}>
                Restart (keep score)
              </button>
              <button className="option-button" onClick={restartQuizResetScore}>
                Restart & Reset Score
              </button>
            </div>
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
