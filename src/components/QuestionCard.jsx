// One question with its A-D options. The selected answer lives in the parent (lifting state up).
function QuestionCard({ question, number, total, selected, onSelect }) {
  return (
    <div className="card big stack">
      <span className="chip text-indigo" style={{ alignSelf: 'flex-start' }}>
        <span className="icon">quiz</span> Question {number} of {total}
      </span>
      <h2 className="subtitle">{question.question}</h2>

      <div className="stack-sm" role="radiogroup" aria-label="Answers">
        {question.options.map((option, i) => (
          <label key={option} className={`option ${selected === option ? 'selected' : ''}`}>
            <input
              type="radio"
              className="sr-only"
              name={`question-${number}`}
              checked={selected === option}
              onChange={() => onSelect(option)}
            />
            <span className="letter">{selected === option ? '✓' : String.fromCharCode(65 + i)}</span>
            {option}
          </label>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;
