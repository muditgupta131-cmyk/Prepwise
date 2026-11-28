import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { subjectQuizzes } from '../data/subjectQuizzes';
import { startQuiz } from '../store/quizSlice';
import Button from '../components/Button';
import NotFound from './NotFound';

// Dynamic route /subjects/:subjectId — reads the subject from the URL
function SubjectDetail() {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const subject = subjectQuizzes[subjectId];

  if (!subject) return <NotFound />;

  const handleStart = () => {
    dispatch(startQuiz(subject.questions));
    navigate('/quiz');
  };

  return (
    <div className="no-quiz-container">
      <span className="subject-icon">{subject.icon}</span>
      <h2>{subject.title}</h2>
      <p>{subject.description}</p>
      <p>{subject.questions.length} questions · {subject.category}</p>
      <div className="hero-cta-group">
        <Button text="Start Practice" onClick={handleStart} variant="primary" />
        <Link to="/subjects" className="btn btn-outline">← Back to Library</Link>
      </div>
    </div>
  );
}

export default SubjectDetail;
