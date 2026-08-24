import React from 'react';
import SubjectPractice from '../components/SubjectPractice';

// SubjectPracticePage component renders the Subject Library on its own route (/subjects)
function SubjectPracticePage({ setQuizQuestions, setUserAnswers, setScore }) {
  return (
    <div className="subjects-page">
      <SubjectPractice
        setQuizQuestions={setQuizQuestions}
        setUserAnswers={setUserAnswers}
        setScore={setScore}
      />
    </div>
  );
}

export default SubjectPracticePage;
