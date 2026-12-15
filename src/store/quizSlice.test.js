import { describe, it, expect } from 'vitest';
import reducer, { startQuiz, submitQuiz } from './quizSlice';

describe('quizSlice', () => {
  it('submitQuiz counts only the correct answers', () => {
    const questions = [
      { question: 'Q1', options: ['A', 'B'], answer: 'A' },
      { question: 'Q2', options: ['C', 'D'], answer: 'D' },
    ];
    let state = reducer(undefined, startQuiz(questions));
    state = reducer(state, submitQuiz({ 0: 'A', 1: 'C' })); // Q1 right, Q2 wrong
    expect(state.score).toBe(1);
  });
});
