import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/generate', label: 'Generate Quiz' },
  { to: '/subjects', label: 'Subjects' },
  { to: '/calendar', label: 'Exam Dates' },
  { to: '/about', label: 'Methodology' },
];

// Shared page layout from the Stitch design: Navbar + current child route (Outlet) + Footer
function Layout() {
  return (
    <div className="app-container min-h-screen flex flex-col pb-[calc(56px+env(safe-area-inset-bottom))] md:pb-0 bg-background text-on-surface font-body-md">
      <Navbar />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-gutter-mobile md:px-margin py-space-lg">
        <Outlet />
      </main>

      <footer className="stitch w-full bg-surface-container-low mt-space-xl shadow-[inset_0_4px_12px_rgb(var(--sh)/0.3)]">
        <div className="max-w-[1280px] mx-auto px-gutter-mobile md:px-margin py-space-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-space-lg pb-space-lg">
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-space-xs">
              <div className="flex items-center gap-space-sm">
                <img alt="PrepWise Logo" className="h-7 w-auto object-contain" src="/stitch/prepwise-logo.jpg" />
                <span className="font-headline-sm text-headline-sm text-on-surface font-extrabold">PrepWise</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
                Ace your college exams without the cram stress with adaptive AI retention loops.
              </p>
            </div>
            <nav className="flex flex-wrap justify-center gap-space-lg text-on-surface-variant font-label-md text-label-md">
              {footerLinks.map(({ to, label }) => (
                <Link key={to} to={to} className="hover:text-primary transition-colors">{label}</Link>
              ))}
            </nav>
          </div>
          <div className="pt-space-md flex flex-col sm:flex-row items-center justify-between text-center sm:text-left text-on-surface-variant font-label-sm text-label-sm gap-space-sm">
            <p>© PrepWise. Built with React &amp; AI Engine for College Group Project.</p>
            <p className="text-outline">Tactile AI Learning Operating System</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
