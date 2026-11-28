import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useExams } from '../context/ExamContext';
import { useUser } from '../context/UserContext';
import { useTheme } from '../context/ThemeContext';

// Navbar component with custom Academic PrepWise SVG Logo & NavLinks
function Navbar() {
  const { upcomingTests } = useExams();
  const { name } = useUser();
  const { theme, setTheme } = useTheme();

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Custom Academic Brand Logo */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon-box">
            <svg
              className="logo-svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 3L1 9L12 15L23 9L12 3Z"
                fill="url(#logo-grad-primary)"
                stroke="#10B981"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M5 13.16V17.5C5 17.5 8.5 20.5 12 20.5C15.5 20.5 19 17.5 19 17.5V13.16"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M21 10.5V16.5"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="21" cy="17.5" r="1" fill="#F59E0B" />
              <defs>
                <linearGradient id="logo-grad-primary" x1="1" y1="3" x2="23" y2="15" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#10B981" />
                  <stop offset="1" stopColor="#059669" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="logo-text">
            Prep<span className="logo-highlight">Wise</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="navbar-links">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/generate"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Generate Quiz
          </NavLink>
          <NavLink
            to="/subjects"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Subject Library
          </NavLink>
          <NavLink
            to="/calendar"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Exam Calendar ({upcomingTests.length})
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            About
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {name ? `Hi, ${name}` : 'Dashboard'}
          </NavLink>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="nav-link"
            aria-label="Toggle dark/light theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
