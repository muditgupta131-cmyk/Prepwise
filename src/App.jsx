import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import GenerateQuiz from './pages/GenerateQuiz';
import Quiz from './pages/Quiz';
import Result from './pages/Result';
import About from './pages/About';
import CalendarPage from './pages/CalendarPage';
import SubjectPracticePage from './pages/SubjectPracticePage';
import './App.css';

function App() {
  // Shared Application State using useState
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(0);

  return (
    <Router>
      <div className="app-container">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content View Container */}
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  setQuizQuestions={setQuizQuestions}
                  setUserAnswers={setUserAnswers}
                  setScore={setScore}
                />
              }
            />
            <Route
              path="/generate"
              element={
                <GenerateQuiz
                  setQuizQuestions={setQuizQuestions}
                  setUserAnswers={setUserAnswers}
                  setScore={setScore}
                />
              }
            />
            <Route
              path="/subjects"
              element={
                <SubjectPracticePage
                  setQuizQuestions={setQuizQuestions}
                  setUserAnswers={setUserAnswers}
                  setScore={setScore}
                />
              }
            />
            <Route
              path="/quiz"
              element={
                <Quiz
                  questions={quizQuestions}
                  setUserAnswers={setUserAnswers}
                  setScore={setScore}
                />
              }
            />
            <Route
              path="/result"
              element={
                <Result
                  questions={quizQuestions}
                  userAnswers={userAnswers}
                  score={score}
                />
              }
            />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-container">
            <p>© {new Date().getFullYear()} PrepWise. Built with React & AI Engine for College Group Project.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
