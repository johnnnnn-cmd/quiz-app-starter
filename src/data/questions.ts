import type { Question } from "../types/quiz";

// This is an example question to show the data structure.
// Replace it and add your own — you need at least 20 questions
// spanning all six categories.

const questions: Question[] = [
  {
    id: 1,
    question: "What does `git clone` do?",
    options: [
      "Creates a new branch",
      "Downloads a repository from GitHub to your machine",
      "Uploads your code to GitHub",
      "Deletes a repository",
    ],
    correctAnswer: 1,
    category: "git",
    explanation:
      "git clone creates a local copy of a remote repository, including its full commit history.",
  },
  {
    id: 2,
    question: "Which hook is commonly used to validate commit messages?",
    options: [
      "pre-commit",
      "commit-msg",
      "post-commit",
      "prepare-commit-msg",
    ],
    correctAnswer: 1,
    category: "tooling",
    explanation: "The commit-msg hook validates the commit message before Git records the commit.",
  },
  {
    id: 3,
    question: "What is the purpose of `React.useEffect`?",
    options: [
      "Create a new component",
      "Run side effects after rendering",
      "Mutate props directly",
      "Replace the need for state",
    ],
    correctAnswer: 1,
    category: "react",
    explanation: "useEffect runs side effects after a component renders and can clean them up later.",
  },
  {
    id: 4,
    question: "Which CSS property changes the text color?",
    options: [
      "background-color",
      "font-size",
      "color",
      "border-color",
    ],
    correctAnswer: 2,
    category: "html-css",
    explanation: "The color property sets the foreground color of text.",
  },
  {
    id: 5,
    question: "What TypeScript type is used for an array of numbers?",
    options: [
      "number[]",
      "Array<string>",
      "{ length: number }",
      "Record<string, number>",
    ],
    correctAnswer: 0,
    category: "typescript",
    explanation: "number[] is the TypeScript syntax for an array of numbers.",
  },
];

export default questions;
