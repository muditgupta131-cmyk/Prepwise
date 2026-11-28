import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';
import { useExams } from '../context/ExamContext';

// Validate the add-exam form; returns an object of field -> error message
function validateExam({ title, date }) {
  const errors = {};
  const today = new Date().toISOString().slice(0, 10);
  if (title.trim().length < 3) errors.title = 'Exam name must be at least 3 characters.';
  if (!date) errors.date = 'Please pick an exam date.';
  else if (date < today) errors.date = 'Exam date cannot be in the past.';
  return errors;
}

// Exam Calendar Component with Permanent Yellow Border Cards (No Subject Tag)
function ExamCalendar() {
  const navigate = useNavigate();

  // Exams list comes from ExamContext so the Navbar count stays in sync
  const { upcomingTests, addTest, deleteTest } = useExams();

  // Controlled form: one state object for all fields + validation errors
  const [form, setForm] = useState({ title: '', date: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  // Handle adding a new test to the list
  const handleAddTest = (e) => {
    e.preventDefault();
    const validationErrors = validateExam(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    addTest(form.title.trim(), form.date);
    setForm({ title: '', date: '' });
  };

  return (
    <section className="calendar-section about-section">
      <div className="section-header text-center">
        <span className="section-subtitle">STUDY PLANNER</span>
        <h2 className="section-title">📅 Upcoming Exams & Test Dates</h2>
        <p className="calendar-subtext">Track test dates and generate practice quizzes before exam day.</p>
      </div>

      {/* Container Div on top of listed exams for Add Test Form */}
      <div className="add-test-box">
        <h3 className="form-box-title">Add New Upcoming Exam</h3>
        <form onSubmit={handleAddTest} className="simple-test-form" noValidate>
          <input
            type="text"
            name="title"
            placeholder="Exam Name (e.g. React Viva)"
            value={form.title}
            onChange={handleChange}
            className="count-select"
            aria-invalid={!!errors.title}
          />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="count-select"
            aria-invalid={!!errors.date}
          />
          <Button text="Add Exam +" type="submit" variant="primary" />
        </form>
        {(errors.title || errors.date) && (
          <div className="alert-box error" role="alert">
            <span className="alert-icon">⚠️</span>
            <span>{errors.title || errors.date}</span>
          </div>
        )}
      </div>

      {/* Render list of test cards using .map() */}
      <div className="tests-grid">
        {upcomingTests.map((test) => (
          <div key={test.id} className="test-card">
            <div className="test-card-header">
              <span className="test-date-badge">📅 {test.date}</span>
              <button
                onClick={() => deleteTest(test.id)}
                className="delete-test-btn"
                title="Remove Test"
              >
                ✕
              </button>
            </div>
            <h3 className="test-card-title">{test.title}</h3>
            <div className="test-card-actions">
              <Button
                text="Prepare Quiz"
                onClick={() => navigate('/generate')}
                variant="outline"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExamCalendar;
