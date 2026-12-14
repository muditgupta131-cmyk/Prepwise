import { lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from './components/Layout';
import Dashboard, { DashboardProfile, DashboardStats } from './pages/Dashboard';
import NotFound from './pages/NotFound';

// Code splitting: each page is downloaded only when the user opens it (see <Suspense> in Layout)
const Home = lazy(() => import('./pages/Home'));
const GenerateQuiz = lazy(() => import('./pages/GenerateQuiz'));
const Subjects = lazy(() => import('./pages/Subjects'));
const SubjectDetail = lazy(() => import('./pages/SubjectDetail'));
const Quiz = lazy(() => import('./pages/Quiz'));
const Result = lazy(() => import('./pages/Result'));
const CalendarPage = lazy(() => import('./pages/CalendarPage'));
const About = lazy(() => import('./pages/About'));

// Protected route: /quiz and /result only open when a quiz has been started
function RequireQuiz({ children }) {
  const hasQuiz = useSelector((state) => state.quiz.questions.length > 0);
  return hasQuiz ? children : <Navigate to="/generate" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Nested routes: every page renders inside Layout's <Outlet /> */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="generate" element={<GenerateQuiz />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="subjects/:subjectId" element={<SubjectDetail />} />
          <Route path="quiz" element={<RequireQuiz><Quiz /></RequireQuiz>} />
          <Route path="result" element={<RequireQuiz><Result /></RequireQuiz>} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="about" element={<About />} />
          <Route path="dashboard" element={<Dashboard />}>
            <Route index element={<DashboardProfile />} />
            <Route path="stats" element={<DashboardStats />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
