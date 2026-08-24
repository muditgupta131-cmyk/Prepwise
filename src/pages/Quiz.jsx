import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QuestionCard from '../components/QuestionCard';
import Button from '../components/Button';

// Quiz Page Component (displays 1 question at a time)
function Quiz({ questions, setUserAnswers, setScore }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const navigate = useNavigate();

  // If no questions are available (direct URL access), redirect to generate page
  if (!questions || questions.length === 0) {
    return (
      <div className="no-quiz-container">
        <h2>No Active Quiz Found</h2>
        <p>Please upload a study document first to generate questions.</p>
        <Button
          text="Go to Generate Quiz"
          onClick={() => navigate('/generate')}
          variant="primary"
        />
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const isFirstQuestion = currentIndex === 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  // Handle option selection for current question
  const handleOptionSelect = (option) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentIndex]: option,
    });
  };

  // Move to next question
  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  // Move to previous question
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Calculate score and submit quiz
  const handleSubmitQuiz = () => {
    let calculatedScore = 0;

    // Loop through questions to check correct answers
    questions.forEach((q, index) => {
      const userAnswer = selectedAnswers[index];
      if (userAnswer === q.answer) {
        calculatedScore += 1;
      }
    });

    // Save user answers & score to parent App state
    setUserAnswers(selectedAnswers);
    setScore(calculatedScore);

    // Navigate to Result page
    navigate('/result');
  };

  return (
    <div className="quiz-page">
      <div className="quiz-container">
        {/* Render current Question Card */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          totalQuestions={totalQuestions}
          selectedOption={selectedAnswers[currentIndex] || null}
          onOptionSelect={handleOptionSelect}
        />

        {/* Navigation & Submit Action Buttons */}
        <div className="quiz-actions">
          <Button
            text="← Previous"
            onClick={handlePrevious}
            variant="secondary"
            disabled={isFirstQuestion}
          />

          {!isLastQuestion ? (
            <Button
              text="Next →"
              onClick={handleNext}
              variant="primary"
            />
          ) : (
            <Button
              text="Submit Quiz ✔"
              onClick={handleSubmitQuiz}
              variant="success"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Quiz;
