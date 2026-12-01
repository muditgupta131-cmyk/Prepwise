import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useExams } from '../context/ExamContext';
import { useUser } from '../context/UserContext';
import { useTheme } from '../context/ThemeContext';
import { daysUntil } from '../data/quizHistory';

// Clay shadows from the Stitch design (colors are CSS vars so dark mode works)
const CLAY = 'shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]';

const links = [
  { to: '/', label: 'Home', short: 'Home', icon: 'home', end: true },
  { to: '/generate', label: 'Generate Quiz', short: 'Generate', icon: 'auto_awesome' },
  { to: '/subjects', label: 'Subjects', short: 'Subjects', icon: 'menu_book' },
  { to: '/dashboard', label: 'Dashboard', short: 'Profile', icon: 'person' },
  { to: '/calendar', label: 'Calendar', short: 'Calendar', icon: 'calendar_month' },
  { to: '/about', label: 'About', short: 'About', icon: 'info' },
];

// Navbar: frosted clay header from the Stitch design
function Navbar() {
  const { upcomingTests } = useExams();
  const { name } = useUser();
  const { theme, setTheme } = useTheme();
  const soon = upcomingTests.filter((t) => daysUntil(t.date) >= 0).length;

  return (
    <>
    <header className="stitch sticky top-0 z-50 w-full px-gutter-mobile md:px-margin pt-space-sm">
      <div className="max-w-[1280px] mx-auto min-h-20 bg-surface/85 backdrop-blur-xl rounded-lg shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] px-gutter py-space-sm flex flex-wrap items-center justify-between gap-space-sm">
        <Link to="/" className="flex items-center gap-space-sm">
          <img alt="PrepWise Logo" className="h-8 w-auto object-contain" src="/stitch/prepwise-logo.jpg" />
          <span className="font-headline-sm text-headline-sm text-on-surface font-extrabold tracking-tight">PrepWise</span>
          <span className="font-label-sm text-label-sm bg-primary-container text-on-primary-container px-space-xs py-0.5 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]">AI</span>
        </Link>

        {/* Desktop/tablet pills; phones get the bottom tab bar below */}
        <nav aria-label="Main" className="hidden md:flex order-last xl:order-none w-full xl:w-auto items-center gap-space-xs overflow-x-auto bg-surface-container-low p-1.5 rounded-full shadow-[inset_3px_3px_6px_rgb(var(--sh)/0.5),inset_-3px_-3px_6px_rgb(var(--hl)/calc(0.8*var(--hl-a)))]">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                'whitespace-nowrap font-label-md text-label-md px-space-md py-space-xs rounded-full transition-all ' +
                (isActive
                  ? 'bg-surface-container text-on-surface font-bold shadow-[-2px_-2px_6px_rgb(var(--hl)/calc(0.8*var(--hl-a))),2px_2px_6px_rgb(var(--sh)/0.6)]'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest')
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-space-sm">
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle dark/light theme"
            className={`w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-on-surface ${CLAY} active:shadow-[inset_2px_2px_5px_rgb(var(--sh)/0.7),inset_-2px_-2px_5px_rgb(var(--hl)/calc(0.9*var(--hl-a)))] transition-all`}
          >
            <span className="material-symbols-outlined text-[20px]">{theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
          </button>
          <Link to="/calendar" className={`hidden sm:flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container-low ${CLAY}`}>
            <span className="material-symbols-outlined text-[18px] text-secondary">calendar_today</span>
            <span className="font-label-sm text-label-sm text-on-surface">
              {soon ? `${soon} ${soon === 1 ? 'Exam' : 'Exams'} Soon` : 'No Upcoming Exams'}
            </span>
            {soon > 0 && <span className="w-2 h-2 rounded-full bg-tertiary-container animate-pulse"></span>}
          </Link>
          <Link to="/dashboard" className="flex items-center gap-space-sm px-space-sm py-1 rounded-full bg-surface-container-low shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_4px_10px_rgb(var(--sh)/0.7)]">
            <span aria-hidden="true" className="w-8 h-8 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-label-lg text-label-lg font-extrabold">
              {name.trim() ? name.trim()[0].toUpperCase() : <span className="material-symbols-outlined text-[18px]">person</span>}
            </span>
            <span className="hidden md:block pr-space-xs font-label-sm text-label-sm text-on-surface">
              {name ? `Hi, ${name} 👋` : 'Set your name'}
            </span>
          </Link>
        </div>
      </div>
    </header>

    {/* Phone navigation: fixed bottom tab bar (thumb-reachable, all 6 sections visible) */}
    <nav
      aria-label="Main"
      className="stitch md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-xl border-t border-outline-variant/40 shadow-[0_-6px_16px_rgb(var(--sh)/0.35)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-6">
        {links.map(({ to, short, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              'flex flex-col items-center justify-center gap-0.5 min-h-[56px] py-1.5 font-label-sm text-[10px] tracking-normal transition-colors ' +
              (isActive ? 'text-secondary font-extrabold' : 'text-on-surface-variant')
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`material-symbols-outlined text-[22px] px-3 rounded-full transition-colors ${isActive ? 'bg-secondary-fixed' : ''}`}
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {icon}
                </span>
                {short}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
    </>
  );
}

export default Navbar;
