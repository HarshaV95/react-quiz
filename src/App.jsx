import { useState } from "react";
import questions from "./questions";
import "./App.css";

function App() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (qIndex, option) => {
    setAnswers({ ...answers, [qIndex]: option });
  };

  const calculateResult = () => {
    let correct = 0;
    let attempted = Object.keys(answers).length;

    questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });

    return {
      attempted,
      correct,
      wrong: attempted - correct,
      marks: correct
    };
  };

  const result = calculateResult();

  return (
    <div className="container">
      <h1>React Slip Test</h1>

      {!submitted &&
        questions.map((q, i) => (
          <div className="question-card" key={i}>
            <p className="question">
              {i + 1}. {q.question}
            </p>
            {q.options.map(opt => (
              <label key={opt} className="option">
                <input
                  type="radio"
                  name={`q${i}`}
                  onChange={() => handleChange(i, opt)}
                />
                {opt}
              </label>
            ))}
          </div>
        ))}

      {!submitted && (
        <button className="submit-btn" onClick={() => setSubmitted(true)}>
          Submit Exam
        </button>
      )}

      {submitted && (
        <div className="result">
          <h2>Result</h2>
          <p>Attempted: {result.attempted}</p>
          <p>Correct: {result.correct}</p>
          <p>Wrong: {result.wrong}</p>
          <p>Marks: {result.marks} / 30</p>
        </div>
      )}
    </div>
  );
}

export default App;
