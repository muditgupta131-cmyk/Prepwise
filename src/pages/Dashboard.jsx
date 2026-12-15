import { NavLink, Outlet } from 'react-router-dom';
import { loadHistory } from '../data/quizHistory';
import { useUser } from '../context/UserContext';

// Dashboard: tab links + the chosen child route (nested routing with <Outlet />)
function Dashboard() {
  const { name } = useUser();

  return (
    <div className="card big stack" style={{ maxWidth: '40rem', margin: '0 auto' }}>
      <h1 className="title">Hi, {name || 'Student'}</h1>
      <nav className="segmented">
        <NavLink to="/dashboard" end className={({ isActive }) => (isActive ? 'active' : '')}>Profile</NavLink>
        <NavLink to="/dashboard/stats" className={({ isActive }) => (isActive ? 'active' : '')}>Stats</NavLink>
      </nav>
      <Outlet />
    </div>
  );
}

// /dashboard: the name is saved in UserContext, so the Navbar updates while you type
export function DashboardProfile() {
  const { name, setName } = useUser();

  return (
    <div>
      <label className="label" htmlFor="name">Your Name</label>
      <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
    </div>
  );
}

// /dashboard/stats: past quizzes saved in this browser, newest first. Open one to review its answers.
export function DashboardStats() {
  const history = loadHistory().reverse();

  if (history.length === 0) return <p className="muted">No quiz submitted yet.</p>;
  return (
    <div className="stack-sm">
      {history.map((h, n) => (
        <details key={n} className="card">
          <summary>
            <strong>{h.day}</strong> - scored {h.score} / {h.total} ({Math.round((h.score / h.total) * 100)}%)
          </summary>
          {h.questions ? (
            h.questions.map((q, i) => (
              <div key={i} className="stack-sm">
                <p><strong>{i + 1}. {q.question}</strong></p>
                <p className="small">
                  Your answer: {h.answers[i] || 'Not answered'}
                  {h.answers[i] !== q.answer && <> | Correct answer: {q.answer}</>}
                </p>
              </div>
            ))
          ) : (
            <p className="muted small">Details are only kept for the latest 10 quizzes.</p>
          )}
        </details>
      ))}
    </div>
  );
}

export default Dashboard;
