import React from 'react';
import ExamCalendar from '../components/ExamCalendar';

// CalendarPage component renders the Exam Calendar & Study Planner on its own dedicated route (/calendar)
function CalendarPage() {
  return (
    <div className="calendar-page">
      <div className="page-header text-center" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 className="page-title">Study Planner & Exam Calendar</h1>
        <p className="page-subtitle">
          Keep track of your upcoming test dates and generate practice quizzes before exam day.
        </p>
      </div>

      {/* Render standalone ExamCalendar component */}
      <ExamCalendar />
    </div>
  );
}

export default CalendarPage;
