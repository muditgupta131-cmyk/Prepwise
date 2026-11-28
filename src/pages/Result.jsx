import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Button from '../components/Button';

// Result Page Component
function Result() {
  const { questions, userAnswers, score } = useSelector((state) => state.quiz);
  const navigate = useNavigate();

  // If no questions exist (e.g. direct page refresh/access), redirect to subjects or generate page
  if (!questions || questions.length === 0) {
    return (
      <div className="no-quiz-container">
        <h2>No Results to Display</h2>
        <p>Please select a subject or generate a quiz first.</p>
        <div className="hero-cta-group">
          <Button
            text="Go to Subject Library"
            onClick={() => navigate('/subjects')}
            variant="primary"
          />
          <Button
            text="Go to Generate Quiz"
            onClick={() => navigate('/generate')}
            variant="outline"
          />
        </div>
      </div>
    );
  }

  const totalQuestions = questions.length;
  const incorrectCount = totalQuestions - score;
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="result-page">
      <div className="result-container">
        {/* Header */}
        <div className="result-header">
          <span className="party-emoji">🎉</span>
          <h1 className="result-title">Quiz Completed!</h1>
          <p className="result-subtitle">Here is a breakdown of your quiz performance.</p>
        </div>

        {/* Score Summary Box */}
        <div className="score-summary-card">
          <div className="score-badge">
            <span className="score-number">{score}</span>
            <span className="score-total">/ {totalQuestions}</span>
          </div>
          <div className="score-stats">
            <div className="stat-item correct">
              <span className="stat-value">{score}</span>
              <span className="stat-label">Correct Answers</span>
            </div>
            <div className="stat-item incorrect">
              <span className="stat-value">{incorrectCount}</span>
              <span className="stat-label">Incorrect Answers</span>
            </div>
            <div className="stat-item percentage">
              <span className="stat-value">{percentage}%</span>
              <span className="stat-label">Total Percentage</span>
            </div>
          </div>
        </div>

        {/* Answer Review Section */}
        <div className="review-section">
          <h2 className="review-title">Detailed Answer Review</h2>

          <div className="review-list">
            {questions.map((item, index) => {
              const userAnswer = userAnswers[index];
              const isCorrect = userAnswer === item.answer;

              return (
                <div
                  key={index}
                  className={`review-card ${isCorrect ? 'correct-border' : 'incorrect-border'}`}
                >
                  <div className="review-card-header">
                    <span className="review-question-num">Question {index + 1}</span>
                    <span className={`status-badge ${isCorrect ? 'status-correct' : 'status-incorrect'}`}>
                      {isCorrect ? '✓ Correct' : '✗ Incorrect'}
                    </span>
                  </div>

                  <h3 className="review-question-text">{item.question}</h3>

                  <div className="review-answers-info">
                    <div className="review-answer-row">
                      <strong>Your Answer: </strong>
                      <span className={isCorrect ? 'text-correct' : 'text-incorrect'}>
                        {userAnswer ? userAnswer : 'Not Answered'}
                      </span>
                    </div>

                    {!isCorrect && (
                      <div className="review-answer-row">
                        <strong>Correct Answer: </strong>
                        <span className="text-correct">{item.answer}</span>
                      </div>
                    )}
                  </div>

                  {/* Explanation box */}
                  {item.explanation && (
                    <div className="explanation-box">
                      <span className="explanation-label">💡 Explanation: </span>
                      <span>{item.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="result-actions hero-cta-group">
          <Button
            text="Back to Subject Library 📚"
            onClick={() => navigate('/subjects')}
            variant="primary"
          />
          <Button
            text="Retake Quiz 🔄"
            onClick={() => navigate('/quiz')}
            variant="outline"
          />
          <Button
            text="Upload New Notes 📤"
            onClick={() => navigate('/generate')}
            variant="secondary"
          />
        </div>
      </div>
    </div>
  );
}

export default Result;
