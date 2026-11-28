import React from 'react';
import { useNavigate } from 'react-router-dom';
import { subjectQuizzes } from '../data/subjectQuizzes';
import Button from './Button';

// Simple Subject Practice Component
function SubjectPractice() {
  const navigate = useNavigate();

  // Open the subject's detail page (dynamic route /subjects/:subjectId)
  const handleSelectSubject = (key) => {
    navigate(`/subjects/${key}`);
  };

  return (
    <section className="subject-practice-section about-section">
      <div className="section-header text-center">
        <span className="section-subtitle">PRACTICE LIBRARY</span>
        <h2 className="section-title">Select a Subject to Practice</h2>
        <p className="section-description">Choose a subject to start an instant 5-question practice quiz.</p>
      </div>

      {/* Render subject cards */}
      <div className="subjects-grid">
        {Object.keys(subjectQuizzes).map((key) => {
          const subject = subjectQuizzes[key];
          return (
            <div key={key} className="subject-card">
              <div className="subject-card-header">
                <span className="subject-icon">{subject.icon}</span>
                <span className="subject-category">{subject.category}</span>
              </div>
              <h3 className="subject-title">{subject.title}</h3>
              <p className="subject-desc">{subject.description}</p>
              <div className="subject-card-actions">
                <Button
                  text="Start Practice"
                  onClick={() => handleSelectSubject(key)}
                  variant="primary"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SubjectPractice;
