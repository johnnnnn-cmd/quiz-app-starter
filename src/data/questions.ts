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
    question: "What is the purpose of `git commit`?",
    options: [
      "It embeds changes you've staged using the 'git add' command to the local repository's history.",
      "To create a new branch",
      "To clone a repository",
      "To configure user",
    ],
    correctAnswer: 0,
    category: "git",
    explanation: "The 'git commit' command is utilised to store changes you've made to the repository's history. It creates a snapshot of your project in that point of time",
  },
  {
    id: 3,
    question: "What is a branch in git?",
    options: [
      "A branch is a clone of a repo",
      "",
      "",
      "A branch is a pointer to a specific line of development in your project's history",
    ],
    correctAnswer: 3,
    category: "git",
    explanation: ""
  },
  {
    id: 3,
    question: "How do you configure a user in git?",
    options: [
      "By using the command 'git config --global user.name 'Your name''",
      "By using the command 'git init'",
      "By using the command 'git add'",
      "",
    ],
    correctAnswer: 0,
    category: "git",
    explanation: ""
  },
  {
    id: 4,
    question: "How do you create a new branch in git?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "git",
    explanation: ""
  },
  {
    id: 5,
    question: "Does typescript adopt static-typing or dynamic-typing?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "typescript",
    explanation: ""
  },
  {
    id: 6,
    question: "How do you configure a user in git?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "git",
    explanation: ""
  },
  {
    id: 7,
    question: "What does the html tag '<p>' do?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "html-css",
    explanation: ""
  },
  {
    id: 8,
    question: "What does CSS stand for?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "html-css",
    explanation: ""
  },
  {
    id: 9,
    question: "What is React?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: ""
  },
  {
    id: 10,
    question: "which library does React belong to?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: ""
  },
  {
    id: 11,
    question: "What is JSX?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: ""
  },
  {
    id: 12,
    question: "What is the purpose of 'useState' in React?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: ""
  },
  {
    id: 13,
    question: "How do Props funtion in React?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: ""
  },
  {
    id: 14,
    question: "What is the purpose of 'useState' in React?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: ""
  },
  {
    id: 15,
    question: "Which command is used to install typscript globally?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "typescript",
    explanation: ""
  },
  {
    id: 16,
    question: "What is the purpose of 'useState' in React?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: ""
  }, 
  {
    id: 17,
    question: "What does NPM stand for?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: ""
  },
  {
    id: 18,
    question: "How do you initialise a Node.js project with npm?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: ""
  },
  {
    id: 19,
    question: "How do you initialise a Node.js project with npm?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: ""
  }, 
  {
    id: 20,
    question: "What is '.map()' used for?",
    options: [
      "",
      "",
      "",
      "",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: ""
  }
];




export default questions;
