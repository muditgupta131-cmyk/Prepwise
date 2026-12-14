import { Link, NavLink } from 'react-router-dom';
import { useExams } from '../context/ExamContext';
import { useUser } from '../context/UserContext';
import { useTheme } from '../context/ThemeContext';
import { daysUntil } from '../data/quizHistory';

const links = [
  { to: '/', label: 'Home', short: 'Home', icon: 'home' },
  { to: '/generate', label: 'Generate Quiz', short: 'Generate', icon: 'auto_awesome' },
  { to: '/subjects', label: 'Subjects', short: 'Subjects', icon: 'menu_book' },
  { to: '/dashboard', label: 'Dashboard', short: 'Profile', icon: 'person' },
  { to: '/calendar', label: 'Calendar', short: 'Calendar', icon: 'calendar_month' },
  { to: '/about', label: 'About', short: 'About', icon: 'info' },
];

function Navbar() {
  const { exams } = useExams();
  const { name } = useUser();
  const { theme, toggleTheme } = useTheme();
  const upcoming = exams.filter((exam) => daysUntil(exam.date) >= 0).length;

  return (
    <>
      <header className="header">
        <div className="header-bar">
          <Link to="/" className="brand">
            <img src="/images/logo.jpg" alt="PrepWise logo" />
            PrepWise <span className="ai-badge">AI</span>
          </Link>

          {/* Desktop links (hidden on small screens by CSS) */}
          <nav className="nav-pills" aria-label="Main">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'}>{link.label}</NavLink>
            ))}
          </nav>

          <div className="row">
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark/light theme">
              <span className="icon">{theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <Link to="/calendar" className="chip hide-mobile">
              <span className="icon text-indigo">calendar_today</span>
              {upcoming ? `${upcoming} ${upcoming === 1 ? 'Exam' : 'Exams'} Soon` : 'No Upcoming Exams'}
            </Link>
            <Link to="/dashboard" className="chip">
              <span className="avatar">{name.trim() ? name.trim()[0].toUpperCase() : '?'}</span>
              <span className="hide-mobile">{name ? `Hi, ${name} 👋` : 'Set your name'}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Phones: bottom tab bar (hidden on bigger screens by CSS) */}
      <nav className="bottom-nav" aria-label="Main">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === '/'}>
            <span className="icon">{link.icon}</span>
            {link.short}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Navbar;
