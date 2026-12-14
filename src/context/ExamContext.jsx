import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Context API: upcoming exams, used by the Calendar page, the Navbar and Home
const ExamContext = createContext(null);

const defaultExams = [
  { id: 1, title: 'Web Development & React Viva', date: '2026-08-25' },
  { id: 2, title: 'Database Systems Midterm', date: '2026-08-28' },
  { id: 3, title: 'Operating Systems Quiz', date: '2026-09-02' },
];

export function ExamProvider({ children }) {
  const [exams, setExams] = useLocalStorage('exams', defaultExams);

  const addExam = (title, date) => setExams([...exams, { id: Date.now(), title, date }]);
  const deleteExam = (id) => setExams(exams.filter((exam) => exam.id !== id));

  return (
    <ExamContext.Provider value={{ exams, addExam, deleteExam }}>
      {children}
    </ExamContext.Provider>
  );
}

export function useExams() {
  return useContext(ExamContext);
}
