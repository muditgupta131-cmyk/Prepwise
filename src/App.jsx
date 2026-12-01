import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import GenerateQuiz from './pages/GenerateQuiz';
import Quiz from './pages/Quiz';
import Result from './pages/Result';
import About from './pages/About';
import CalendarPage from './pages/CalendarPage';
import SubjectPracticePage from './pages/SubjectPracticePage';
import SubjectDetail from './pages/SubjectDetail';
import NotFound from './pages/NotFound';
import Dashboard, { DashboardProfile, DashboardStats } from './pages/Dashboard';
import './App.css';
import './styles/stitch.css';

function App() {
  // Quiz state lives in the Redux store, so no props are passed to pages
  return (
    <Router>
      <Routes>
        {/* Nested routes share the Layout (Navbar + Footer) via <Outlet /> */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="generate" element={<GenerateQuiz />} />
          <Route path="subjects" element={<SubjectPracticePage />} />
          <Route path="subjects/:subjectId" element={<SubjectDetail />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="result" element={<Result />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="about" element={<About />} />
          {/* Second level of nesting: Dashboard tabs render in Dashboard's <Outlet /> */}
          <Route path="dashboard" element={<Dashboard />}>
            <Route index element={<DashboardProfile />} />
            <Route path="stats" element={<DashboardStats />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
