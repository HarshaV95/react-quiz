const questions = [
  {
    question: "React is mainly used for",
    options: ["Database", "Backend", "User Interface", "API"],
    answer: "User Interface"
  },
  {
    question: "Which hook is used to manage state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: "useState"
  },
  {
    question: "JSX stands for",
    options: ["Java XML", "JS Extension", "JavaScript XML", "JSON XML"],
    answer: "JavaScript XML"
  },
  {
    question: "Props are",
    options: ["Mutable", "Immutable", "State", "Functions"],
    answer: "Immutable"
  },
  {
    question: "Which hook runs after render?",
    options: ["useState", "useEffect", "useContext", "useRef"],
    answer: "useEffect"
  },
];

// duplicate to make 30
while (questions.length < 30) {
  questions.push({ ...questions[questions.length % 5] });
}

export default questions;
