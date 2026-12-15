// Quiz history saved in this browser (localStorage), used for the real stats on the Home page.
// shortcut: per-browser only, no accounts; move to the backend if users need it across devices.
const KEY = 'quizHistory';

// Local calendar day as 'YYYY-MM-DD'
export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function loadHistory() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

const KEEP_DETAILS = 10; // only the latest quizzes keep their questions and answers, so localStorage stays small

// Add one quiz to the list. Older entries drop their questions/answers but keep day, score, total for the stats.
export function addEntry(list, entry, keep = KEEP_DETAILS) {
  return [...list, entry].map((h, i, all) =>
    i >= all.length - keep ? h : { day: h.day, score: h.score, total: h.total }
  );
}

export function recordQuiz(score, total, questions = [], answers = {}) {
  if (!total) return;
  const list = addEntry(loadHistory(), { day: dayKey(), score, total, questions, answers });
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // storage full or blocked: stats just won't include this quiz
  }
}

// { count, avg (0-100 or null), streak (consecutive days with a quiz, ending today or yesterday) }
export function computeStats(history, today = new Date()) {
  const count = history.length;
  const avg = count ? Math.round((history.reduce((s, h) => s + h.score / h.total, 0) / count) * 100) : null;

  const days = new Set(history.map((h) => h.day));
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1); // a streak stays alive until today ends
  let streak = 0;
  while (days.has(dayKey(d))) {
    streak += 1;
    d.setDate(d.getDate() - 1);
  }
  return { count, avg, streak };
}

// Whole days from today until a 'YYYY-MM-DD' date (negative = past)
export function daysUntil(dateStr, today = new Date()) {
  const [y, m, day] = dateStr.split('-').map(Number);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((new Date(y, m - 1, day) - start) / 86400000);
}
