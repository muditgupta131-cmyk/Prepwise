// Self-check for quizHistory.js — run with: npm run check
import assert from 'node:assert/strict';
import { addEntry, computeStats, daysUntil } from './quizHistory.js';

const today = new Date(2026, 11, 1); // 1 Dec 2026
const q = (day, score, total = 5) => ({ day, score, total });

assert.deepEqual(computeStats([], today), { count: 0, avg: null, streak: 0 });
// today + 2 previous days, then a gap
assert.equal(computeStats([q('2026-12-01', 5), q('2026-11-30', 0), q('2026-11-29', 5), q('2026-11-27', 5)], today).streak, 3);
// no quiz today yet: streak counts back from yesterday
assert.equal(computeStats([q('2026-11-30', 1), q('2026-11-29', 1)], today).streak, 2);
// last quiz 2 days ago: streak broken
assert.equal(computeStats([q('2026-11-29', 1)], today).streak, 0);
// streak across a month boundary, several quizzes on one day count once
assert.equal(computeStats([q('2026-12-01', 1), q('2026-12-01', 2), q('2026-11-30', 1)], today).streak, 2);
// average of percentages: 100% and 50% -> 75
assert.equal(computeStats([q('2026-12-01', 5, 5), q('2026-12-01', 5, 10)], today).avg, 75);

assert.equal(daysUntil('2026-12-04', today), 3);
assert.equal(daysUntil('2026-12-01', today), 0);
assert.equal(daysUntil('2026-08-25', today) < 0, true);

// addEntry: only the latest `keep` quizzes keep their questions and answers
const withDetails = (n) => ({ day: '2026-12-01', score: n, total: 5, questions: [{ question: 'Q' }], answers: { 0: 'A' } });
const saved = addEntry([withDetails(1), withDetails(2)], withDetails(3), 2);
assert.equal(saved.length, 3); // nothing is deleted, so stats keep counting every quiz
assert.equal(saved[0].questions, undefined); // oldest lost its details
assert.equal(saved[1].questions.length, 1); // the latest two keep them
assert.equal(saved[2].score, 3);

console.log('quizHistory: all checks passed');
