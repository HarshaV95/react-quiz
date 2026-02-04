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
    question: "Props in React are",
    options: ["Mutable", "Immutable", "State", "Functions"],
    answer: "Immutable"
  },
  {
    question: "Which hook runs after render?",
    options: ["useState", "useEffect", "useContext", "useRef"],
    answer: "useEffect"
  },
  {
    question: "What is Virtual DOM?",
    options: [
      "Real DOM copy",
      "Lightweight DOM copy",
      "Database",
      "HTML parser"
    ],
    answer: "Lightweight DOM copy"
  },
  {
    question: "Which method is used to render React 18 apps?",
    options: [
      "ReactDOM.render()",
      "renderApp()",
      "createRoot()",
      "mount()"
    ],
    answer: "createRoot()"
  },
  {
    question: "Keys in React lists are used to",
    options: [
      "Style elements",
      "Identify elements uniquely",
      "Sort elements",
      "Remove elements"
    ],
    answer: "Identify elements uniquely"
  },
  {
    question: "What happens when state changes?",
    options: [
      "Page reloads",
      "Component re-renders",
      "Props change",
      "DOM resets"
    ],
    answer: "Component re-renders"
  },
  {
    question: "Which hook is used for side effects?",
    options: ["useState", "useEffect", "useMemo", "useReducer"],
    answer: "useEffect"
  },
  {
    question: "React follows which architecture?",
    options: ["MVC", "MVVM", "Component-based", "Layered"],
    answer: "Component-based"
  },
  {
    question: "Which attribute replaces class in JSX?",
    options: ["class", "className", "css", "style"],
    answer: "className"
  },
  {
    question: "What is lifting state up?",
    options: [
      "Passing props down",
      "Moving state to parent",
      "Using Redux",
      "Using context"
    ],
    answer: "Moving state to parent"
  },
  {
    question: "Which hook is used to access DOM elements?",
    options: ["useState", "useEffect", "useRef", "useMemo"],
    answer: "useRef"
  },
  {
    question: "Controlled components are",
    options: [
      "Handled by DOM",
      "Handled by React state",
      "Stateless",
      "Deprecated"
    ],
    answer: "Handled by React state"
  },
  {
    question: "Which hook is used for performance optimization?",
    options: ["useEffect", "useMemo", "useState", "useRef"],
    answer: "useMemo"
  },
  {
    question: "What is React Fragment used for?",
    options: [
      "Styling",
      "Grouping elements",
      "Routing",
      "State management"
    ],
    answer: "Grouping elements"
  },
  {
    question: "Which hook shares data without prop drilling?",
    options: ["useRef", "useContext", "useMemo", "useState"],
    answer: "useContext"
  },
  {
    question: "What does useEffect dependency array control?",
    options: [
      "Component styling",
      "Effect execution",
      "State creation",
      "DOM access"
    ],
    answer: "Effect execution"
  },
  {
    question: "What is prop drilling?",
    options: [
      "Passing props deeply",
      "Deleting props",
      "Using hooks",
      "Using Redux"
    ],
    answer: "Passing props deeply"
  },
  {
    question: "Which hook replaces lifecycle methods?",
    options: ["useState", "useEffect", "useRef", "useMemo"],
    answer: "useEffect"
  },
  {
    question: "What is reconciliation?",
    options: [
      "Updating state",
      "Comparing Virtual DOM",
      "Rendering JSX",
      "Handling events"
    ],
    answer: "Comparing Virtual DOM"
  },
  {
    question: "React components must start with",
    options: ["Lowercase", "Uppercase", "Number", "Symbol"],
    answer: "Uppercase"
  },
  {
    question: "What is conditional rendering?",
    options: [
      "Rendering CSS",
      "Rendering based on condition",
      "Rendering routes",
      "Rendering props"
    ],
    answer: "Rendering based on condition"
  },
  {
    question: "Which operator is commonly used for conditional rendering?",
    options: ["&&", "++", "--", "**"],
    answer: "&&"
  },
  {
    question: "What does useState return?",
    options: [
      "State only",
      "Setter only",
      "State and setter",
      "Array of objects"
    ],
    answer: "State and setter"
  },
  {
    question: "Which hook is used to memoize functions?",
    options: ["useMemo", "useCallback", "useEffect", "useRef"],
    answer: "useCallback"
  },
  {
    question: "What is SPA in React?",
    options: [
      "Single Page Application",
      "Server Page App",
      "Static Page App",
      "Simple Page App"
    ],
    answer: "Single Page Application"
  },
  {
    question: "Which tool is commonly used for routing?",
    options: ["Redux", "Axios", "React Router", "Formik"],
    answer: "React Router"
  },
  {
    question: "What is default export?",
    options: [
      "Multiple exports",
      "Single export per file",
      "No export",
      "Named export only"
    ],
    answer: "Single export per file"
  }
];

export default questions;
