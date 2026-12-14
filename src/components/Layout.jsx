import { Suspense } from 'react';
import { Link, Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/generate', label: 'Generate Quiz' },
  { to: '/subjects', label: 'Subjects' },
  { to: '/calendar', label: 'Exam Dates' },
  { to: '/about', label: 'About' },
];

// Shared layout: Navbar + the current page (Outlet) + Footer
function Layout() {
  return (
    <div className="page">
      <Navbar />

      <main className="container">
        {/* Shown while a lazy-loaded page is downloading */}
        <Suspense fallback={<p className="muted text-center">Loading...</p>}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="footer">
        <div className="container stack">
          <div className="row between">
            <div className="stack-sm">
              <div className="brand">
                <img src="/images/logo.jpg" alt="PrepWise logo" />
                PrepWise
              </div>
              <p className="muted small">Ace your college exams without the cram stress.</p>
            </div>
            <nav className="row" style={{ gap: '1.5rem' }}>
              {footerLinks.map((link) => (
                <Link key={link.to} to={link.to} className="muted small">{link.label}</Link>
              ))}
            </nav>
          </div>
          <p className="muted small">© PrepWise. Built with React for a college group project.</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
