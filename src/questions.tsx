import type { Question } from "./types.ts";

const questions: Question[] =  [
  {
    text: "Does React use Virtual DOM?",
    options: [
      { text: "Yes", isCorrect: true },
      { text: "No", isCorrect: false },
    ],
  },
  {
    text: "Is JSX required to use React?",
    options: [
      { text: "Yes", isCorrect: false },
      { text: "No", isCorrect: true },
    ],
  },
  {
    text: "Can React be used for mobile development?",
    options: [
      { text: "Yes", isCorrect: true },
      { text: "No", isCorrect: false },
    ],
  },
  {
    text: "Is React maintained by Google?",
    options: [
      { text: "Yes", isCorrect: false },
      { text: "No", isCorrect: true },
    ],
  },
  {
    text: "Which hook is used to manage state in React?",
    options: [
      { text: "useState", isCorrect: true },
      { text: "useEffect", isCorrect: false },
    ],
  },
  {
    text: "What is the correct way to pass data to a component?",
    options: [
      { text: "Using props", isCorrect: true },
      { text: "Using state only", isCorrect: false },
    ],
  },
  {
    text: "Does React support component reusability?",
    options: [
      { text: "Yes", isCorrect: true },
      { text: "No", isCorrect: false },
    ],
  },
  {
    text: "Which hook is used for side effects?",
    options: [
      { text: "useEffect", isCorrect: true },
      { text: "useRef", isCorrect: false },
    ],
  },
  {
    text: "Is React a framework?",
    options: [
      { text: "Yes", isCorrect: false },
      { text: "No", isCorrect: true },
    ],
  },
  {
    text: "Can React be combined with TypeScript?",
    options: [
      { text: "Yes", isCorrect: true },
      { text: "No", isCorrect: false },
    ],
  },
];

export default questions;