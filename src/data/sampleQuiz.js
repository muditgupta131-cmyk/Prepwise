// Fallback sample questions dataset for Demo / Testing mode
// Used when API key is not configured or during viva demonstrations

export const sampleQuiz = [
  {
    question: "What is React?",
    options: [
      "A programming language",
      "A JavaScript library for building user interfaces",
      "A relational database management system",
      "A desktop operating system"
    ],
    answer: "A JavaScript library for building user interfaces",
    explanation: "React is an open-source JavaScript library created by Meta for building UI components."
  },
  {
    question: "What is JSX in React?",
    options: [
      "Java Syntax Extension",
      "JavaScript XML - a syntax extension that looks like HTML",
      "JSON XML Parser",
      "Java Structured eXecution"
    ],
    answer: "JavaScript XML - a syntax extension that looks like HTML",
    explanation: "JSX allows us to write HTML-like markup directly inside JavaScript files in React."
  },
  {
    question: "How do you pass data from a parent component to a child component in React?",
    options: [
      "Using State",
      "Using Props",
      "Using LocalStorage",
      "Using Redux"
    ],
    answer: "Using Props",
    explanation: "Props (short for properties) are read-only arguments passed into React components like HTML attributes."
  },
  {
    question: "Which hook is used to declare state variables in a functional component?",
    options: [
      "useEffect",
      "useContext",
      "useState",
      "useRef"
    ],
    answer: "useState",
    explanation: "useState is the built-in React hook used to add state tracking to functional components."
  },
  {
    question: "What array method is commonly used to render lists of items in React JSX?",
    options: [
      ".forEach()",
      ".map()",
      ".filter()",
      ".reduce()"
    ],
    answer: ".map()",
    explanation: ".map() transforms an array of data items into an array of React JSX elements."
  }
];
