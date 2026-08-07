

import { useState, useCallback } from 'react';
import type { Question, QuizResult } from '../types/quiz';

interface UseQuizProps {
  questions: Question[];
}

export function useQuiz({ questions }: UseQuizProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<Record<number, number>>({});

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  const isFirstQuestion = currentIndex === 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const isCurrentQuestionAnswered = answeredQuestions[currentIndex] !== undefined;
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  const quizResult: QuizResult | null = isFinished
    ? {
        score,
        totalQuestions,
        percentage: Math.round((score / totalQuestions) * 100),
      }
    : null;

  const handleOptionSelect = useCallback(
    (optionIndex: number) => {
      if (selectedOption !== null) return;

      setSelectedOption(optionIndex);

      setAnsweredQuestions((prev) => ({
        ...prev,
        [currentIndex]: optionIndex,
      }));

      if (optionIndex === currentQuestion.correctAnswer) {
        setScore((prev) => prev + 1);
      }
    },
    [selectedOption, currentIndex, currentQuestion]
  );

  const handleNext = useCallback(() => {
    if (isLastQuestion) {
      setIsFinished(true);
    } else {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setSelectedOption(
        answeredQuestions[nextIndex] !== undefined ? answeredQuestions[nextIndex] : null
      );
    }
  }, [isLastQuestion, currentIndex, answeredQuestions]);

  const handlePrevious = useCallback(() => {
    if (!isFirstQuestion) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      setSelectedOption(
        answeredQuestions[prevIndex] !== undefined ? answeredQuestions[prevIndex] : null
      );
    }
  }, [isFirstQuestion, currentIndex, answeredQuestions]);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsFinished(false);
    setAnsweredQuestions({});
  }, []);

  return {
    currentQuestion,
    currentIndex,
    totalQuestions,
    score,
    selectedOption,
    isFinished,
    isFirstQuestion,
    isLastQuestion,
    isCurrentQuestionAnswered,
    progress,
    quizResult,
    handleOptionSelect,
    handleNext,
    handlePrevious,
    handleRestart,
  };
}

