import React, { createContext, useContext, useState } from 'react';

// Context API: shares the upcoming exams list between ExamCalendar and Navbar
const ExamContext = createContext(null);

export function ExamProvider({ children }) {
  const [upcomingTests, setUpcomingTests] = useState([
    { id: 1, title: 'Web Development & React Viva', date: '2026-08-25' },
    { id: 2, title: 'Database Systems Midterm', date: '2026-08-28' },
    { id: 3, title: 'Operating Systems Quiz', date: '2026-09-02' }
  ]);

  const addTest = (title, date) => {
    setUpcomingTests((tests) => [...tests, { id: Date.now(), title, date }]);
  };

  const deleteTest = (idToDelete) => {
    setUpcomingTests((tests) => tests.filter((t) => t.id !== idToDelete));
  };

  return (
    <ExamContext.Provider value={{ upcomingTests, addTest, deleteTest }}>
      {children}
    </ExamContext.Provider>
  );
}

// Custom hook to read the exam context
export function useExams() {
  return useContext(ExamContext);
}
