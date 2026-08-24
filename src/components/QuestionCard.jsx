import React from 'react';

// QuestionCard component displays one question at a time with 4 radio button options
function QuestionCard({ question, questionNumber, totalQuestions, selectedOption, onOptionSelect }) {
  if (!question) return null;

  return (
    <div className="question-card">
      {/* Progress Header */}
      <div className="question-card-header">
        <span className="badge-question">
          Question {questionNumber} of {totalQuestions}
        </span>
      </div>

      {/* Question Text */}
      <h2 className="question-title">{question.question}</h2>

      {/* Options List rendered with .map() */}
      <div className="options-container">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === option;
          return (
            <label
              key={index}
              className={`option-card ${isSelected ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name={`question-${questionNumber}`}
                value={option}
                checked={isSelected}
                onChange={() => onOptionSelect(option)}
                className="option-radio"
              />
              <span className="option-letter">{String.fromCharCode(65 + index)}.</span>
              <span className="option-text">{option}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export default QuestionCard;
