// src/types/quiz.ts

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category:
    "git" | "react" | "typescript" | "tooling" | "deployment" | "html-css";
  explanation: string;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  percentage: number;
}