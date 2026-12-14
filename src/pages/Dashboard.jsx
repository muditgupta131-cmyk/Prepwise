import { NavLink, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useUser } from '../context/UserContext';

// Dashboard: tab links + the chosen child route (nested routing with <Outlet />)
function Dashboard() {
  const { name } = useUser();

  return (
    <div className="card big stack" style={{ maxWidth: '40rem', margin: '0 auto' }}>
      <h1 className="title">Hi, {name || 'Student'} 👋</h1>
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

// /dashboard/stats: last submitted quiz from the Redux store
export function DashboardStats() {
  const { questions, score, submitted } = useSelector((state) => state.quiz);

  if (!submitted) return <p className="muted">No quiz submitted yet.</p>;
  return <p className="h3">Last quiz score: {score} / {questions.length}</p>;
}

export default Dashboard;
