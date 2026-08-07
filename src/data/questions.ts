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
      " A branch is a copy of the main repository",
      " A branch is a separate line of development in a repository",
      "A branch is a pointer to a specific line of development in your project's history",
    ],
    correctAnswer: 3,
    category: "git",
    explanation: " A branch in git is a pointer to a specific line of development in your project's history. It allows you to work on different features or bug fixes independently without affecting the main codebase.",
  },
  {
    id: 3,
    question: "How do you configure a user in git?",
    options: [
      "By using the command 'git config --global user.name 'Your name''",
      "By using the command 'git init'",
      "By using the command 'git add'",
      "  By using the command 'git commit'",
    ],
    correctAnswer: 0,
    category: "git",
    explanation: "To configure a user in git, you use the 'git config' command with the '--global' flag to set your name and email address for all repositories.  "
  },
  {
    id: 4,
    question: "How do you create a new branch in git?",
    options: [
      "By using the command 'git checkout -b <branch-name>'",
      "By using the command 'git branch <branch-name>'",
      "By using the command 'git switch -c <branch-name>'",
      "All of the above",
    ],
    correctAnswer: 3,
    category: "git",
    explanation: "All of the above commands can be used to create a new branch in git."
  },
  {
    id: 5,
    question: "Does typescript adopt static-typing or dynamic-typing?",
    options: [
      "Static-typing",
      "Dynamic-typing",
      "Both",
      "Neither",
    ],
    correctAnswer: 3,
    category: "typescript",
    explanation: "TypeScript adopts static typing, which means that variable types are known at compile time. This allows for better type checking and error detection during development."
  },
  {
    id: 6,
    question: "How do you configure a user in git?",
    options: [
      "git config --global user.name 'Your Name'",
      " git config --global user.email 'your.email@example.com'",
      " git config --global user.name 'Your Name' && git config --global user.email 'your.email@example.com'",
      " None of the above",
    ],
    correctAnswer: 3,
    category: "git",
    explanation: "To configure a user in git, you use the 'git config' command with the '--global' flag to set your name and email address for all repositories."
  },
  {
    id: 7,
    question: "What does the html tag '<p>' do?",
    options: [
      "Defines a paragraph",
      "Defines a heading",
      "Defines a division",
      "Defines a list",
    ],
    correctAnswer: 3,
    category: "html-css",
    explanation: "The '<p>' tag in HTML is used to define a paragraph."
  },
  {
    id: 8,
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Colorful Style Sheets",
      "Content Style Sheets",
    ],
    correctAnswer: 3,
    category: "html-css",
    explanation: "CSS stands for Cascading Style Sheets."
  },
  {
    id: 9,
    question: "What is React?",
    options: [
      "A JavaScript library for building user interfaces",
      "A CSS framework",
      "A backend framework",
      "A database management system",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: " React is a JavaScript library developed by Facebook for building user interfaces, particularly single-page applications where you can create reusable UI components.",
  },
  {
    id: 10,
    question: "which library does React belong to?",
    options: [
      "A JavaScript library",
      "A CSS framework",
      "A backend framework",
      "A database management system",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: " React is a JavaScript library developed by Facebook for building user interfaces, particularly single-page applications where you can create reusable UI components.",
  },
  {
    id: 11,
    question: "What is JSX?",
    options: [
      "A JavaScript extension for creating React elements",
      "A CSS framework",
      "A backend framework",
      "A database management system",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: "JSX is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files, making it easier to create and manage React components."
  },
  {
    id: 12,
    question: "What is the purpose of 'useState' in React?",
    options: [
      "To manage state in functional components",
      "To create new components",
      "To handle events",
      "To style components",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: "The 'useState' hook is used to manage state in functional components."
  },
  {
    id: 13,
    question: "How do Props funtion in React?",
    options: [
      "Props are used to pass data from a parent component to a child component",
      "Props are used to manage state in functional components",
      "Props are used to handle events in React",
      "Props are used to style components in React",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: "Props are used to pass data from a parent component to a child component."
  },
  {
    id: 14,
    question: "What is the purpose of 'useState' in React?",
    options: [
      "To manage state in functional components",
      "To create new components",
      "To handle events",
      "To style components",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: "The 'useState' hook is used to manage state in functional components."
  },
  {
    id: 15,
    question: "Which command is used to install TypeScript globally?",
    options: [
      "npm install -g typescript",
      "npm install typescript",
      "yarn add typescript",
      "yarn global add typescript",
    ],
    correctAnswer: 3,
    category: "typescript",
    explanation: "The command 'npm install -g typescript' is used to install TypeScript globally."
  },
  {
    id: 16,
    question: "What is the purpose of 'useState' in React?",
    options: [
      "To manage state in functional components",
      "To create new components",
      "To handle events",
      "To style components",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: "The 'useState' hook is used to manage state in functional components."
  }, 
  {
    id: 17,
    question: "What does NPM stand for?",
    options: [
      "Node Package Manager",
      "New Package Manager",
      "Node Project Manager",
      "None of the above",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: "NPM stands for Node Package Manager."
  },
  {
    id: 18,
    question: "How do you initialise a Node.js project with npm?",
    options: [
      "npm init",
      "npm create",
      "npm new",
      "npm start",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: "To initialise a Node.js project with npm, you use the 'npm init' command."
  },
  {
    id: 19,
    question: "How do you initialise a Node.js project with npm?",
    options: [
      "npm init",
      "npm create",
      "npm new",
      "npm start",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: "To initialise a Node.js project with npm, you use the 'npm init' command."
  }, 
  {
    id: 20,
    question: "What is '.map()' used for?",
    options: [
      "To create a new array with the results of calling a function for each element",
      "To filter elements from an array",
      "To sort elements in an array",
      "To reduce an array to a single value",
    ],
    correctAnswer: 3,
    category: "react",
    explanation: "The '.map()' method is used to create a new array with the results of calling a function for each element in the original array."
  }
];

export default questions;
