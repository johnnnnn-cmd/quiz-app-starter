// src/components/Quiz.tsx

import React from 'react';
import { useQuiz } from '../hooks/useQuiz';
import { QuestionCard } from './QuestionCard';
import type { Question } from '../types/quiz';
import './Quiz.css';

interface QuizProps {
  questions: Question[];
  onQuizComplete?: (score: number, total: number, percentage: number) => void;
}

export const Quiz: React.FC<QuizProps> = ({ questions, onQuizComplete }) => {
  const {
    currentQuestion,
    currentIndex,
    totalQuestions,
    selectedOption,
    isFirstQuestion,
    isLastQuestion,
    isCurrentQuestionAnswered,
    progress,
    quizResult,
    handleOptionSelect,
    handleNext,
    handlePrevious,
    handleRestart,
  } = useQuiz({ questions });

  React.useEffect(() => {
    if (quizResult && onQuizComplete) {
      onQuizComplete(quizResult.score, quizResult.totalQuestions, quizResult.percentage);
    }
  }, [quizResult, onQuizComplete]);

  // Results Screen
  if (quizResult) {
    return (
      <div className="quiz quiz--results">
        <h2 className="quiz__title">Quiz Complete! 🎉</h2>
        <div className="quiz__score-card">
          <p className="quiz__score-label">Your Score</p>
          <p className="quiz__score-value">
            {quizResult.score} / {quizResult.totalQuestions}
          </p>
          <p className="quiz__score-percentage">{quizResult.percentage}%</p>
        </div>
        <button className="quiz__restart-btn" onClick={handleRestart}>
          Restart Quiz
        </button>
      </div>
    );
  }

  // Quiz Screen
  return (
    <div className="quiz">
      {/* Progress Bar */}
      <div className="quiz__progress-container">
        <div
          className="quiz__progress-bar"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question Card */}
      <QuestionCard
        question={currentQuestion}
        selectedOption={selectedOption}
        onOptionSelect={handleOptionSelect}
        questionNumber={currentIndex + 1}
        totalQuestions={totalQuestions}
        isCurrentQuestionAnswered={isCurrentQuestionAnswered}
      />

      {/* Navigation Buttons */}
      <div className="quiz__navigation">
        <button
          className="quiz__nav-btn quiz__nav-btn--prev"
          onClick={handlePrevious}
          disabled={isFirstQuestion}
        >
          ← Previous
        </button>
        <button
          className="quiz__nav-btn quiz__nav-btn--next"
          onClick={handleNext}
          disabled={selectedOption === null && !isCurrentQuestionAnswered}
        >
          {isLastQuestion ? 'Finish Quiz 🏁' : 'Next Question →'}
        </button>
      </div>
    </div>
  );
};