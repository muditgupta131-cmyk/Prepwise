import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useUser } from '../context/UserContext';

const tabClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

// Dashboard layout: tab links + the selected child route rendered in <Outlet />
function Dashboard() {
  const { name } = useUser();

  return (
    <div className="generate-page">
      <div className="generate-card">
        <h1 className="page-title">Hi, {name || 'Student'}</h1>
        <nav className="navbar-links">
          <NavLink to="/dashboard" className={tabClass} end>Profile</NavLink>
          <NavLink to="/dashboard/stats" className={tabClass}>Stats</NavLink>
        </nav>
        <Outlet />
      </div>
    </div>
  );
}

// /dashboard — name input bound to UserContext (Navbar updates while typing)
export function DashboardProfile() {
  const { name, setName } = useUser();

  return (
    <label className="count-label">
      Your Name:
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        className="count-select"
      />
    </label>
  );
}

// /dashboard/stats — last submitted quiz from the Redux store
export function DashboardStats() {
  const { questions, userAnswers, score } = useSelector((state) => state.quiz);

  if (Object.keys(userAnswers).length === 0) return <p>No quiz submitted yet.</p>;
  return <p>Last quiz score: {score} / {questions.length}</p>;
}

export default Dashboard;
