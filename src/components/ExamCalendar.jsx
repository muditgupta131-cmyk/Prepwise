import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

// Exam Calendar Component with Permanent Yellow Border Cards (No Subject Tag)
function ExamCalendar() {
  const navigate = useNavigate();

  // State to store list of upcoming tests
  const [upcomingTests, setUpcomingTests] = useState([
    { id: 1, title: 'Web Development & React Viva', date: '2026-08-25' },
    { id: 2, title: 'Database Systems Midterm', date: '2026-08-28' },
    { id: 3, title: 'Operating Systems Quiz', date: '2026-09-02' }
  ]);

  // State for form inputs
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');

  // Handle adding a new test to the list
  const handleAddTest = (e) => {
    e.preventDefault();
    if (!title || !date) return;

    const newTest = {
      id: Date.now(),
      title: title,
      date: date
    };

    setUpcomingTests([...upcomingTests, newTest]);
    setTitle('');
    setDate('');
  };

  // Handle deleting a test from the list
  const handleDeleteTest = (idToDelete) => {
    setUpcomingTests(upcomingTests.filter((t) => t.id !== idToDelete));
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
        <form onSubmit={handleAddTest} className="simple-test-form">
          <input
            type="text"
            placeholder="Exam Name (e.g. React Viva)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="count-select"
            required
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="count-select"
            required
          />
          <Button text="Add Exam +" type="submit" variant="primary" />
        </form>
      </div>

      {/* Render list of test cards using .map() */}
      <div className="tests-grid">
        {upcomingTests.map((test) => (
          <div key={test.id} className="test-card">
            <div className="test-card-header">
              <span className="test-date-badge">📅 {test.date}</span>
              <button
                onClick={() => handleDeleteTest(test.id)}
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
