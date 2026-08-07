// src/components/QuestionCard.tsx

import React from 'react';
import type { Question } from '../types/quiz';
import './QuestionCard.css';

interface QuestionCardProps {
  question: Question;
  selectedOption: number | null;
  onOptionSelect: (optionIndex: number) => void;
  questionNumber: number;
  totalQuestions: number;
  isCurrentQuestionAnswered: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  onOptionSelect,
  questionNumber,
  totalQuestions,
  isCurrentQuestionAnswered,
}) => {
  return (
    <div className="question-card">
      {/* Header */}
      <div className="question-card__header">
        <span className="question-card__counter">
          Question {questionNumber} of {totalQuestions}
          {isCurrentQuestionAnswered && (
            <span className="question-card__answered-badge"> ✓ Answered</span>
          )}
        </span>
        <span className="question-card__category">{question.category}</span>
      </div>

      {/* Question Text */}
      <h2 className="question-card__text">{question.question}</h2>

      {/* Options */}
      <div className="question-card__options">
        {question.options.map((option, index) => {
          let buttonClass = 'question-card__option';

          if (selectedOption !== null) {
            if (index === question.correctAnswer) {
              buttonClass += ' question-card__option--correct';
            } else if (index === selectedOption && index !== question.correctAnswer) {
              buttonClass += ' question-card__option--incorrect';
            }
          }

          return (
            <button
              key={index}
              className={buttonClass}
              onClick={() => onOptionSelect(index)}
              disabled={selectedOption !== null}
            >
              <span className="question-card__option-letter">
                {String.fromCharCode(65 + index)}
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {selectedOption !== null && (
        <div className="question-card__feedback">
          <p
            className={`question-card__result ${
              selectedOption === question.correctAnswer
                ? 'question-card__result--correct'
                : 'question-card__result--incorrect'
            }`}
          >
            {selectedOption === question.correctAnswer
              ? ' Correct!'
              : ' Incorrect!'}
          </p>
          <p className="question-card__explanation">
            <strong>Explanation:</strong> {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
};