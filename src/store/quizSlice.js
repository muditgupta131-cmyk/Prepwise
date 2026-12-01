import { createSlice } from '@reduxjs/toolkit';

// Redux Toolkit slice holding the active quiz session (replaces props drilled from App)
const quizSlice = createSlice({
  name: 'quiz',
  initialState: {
    questions: [],
    userAnswers: {},
    score: 0,
    submitted: false,
  },
  reducers: {
    // Start a new quiz from AI-generated, sample or subject questions
    startQuiz: (state, action) => {
      state.questions = action.payload;
      state.userAnswers = {};
      state.score = 0;
      state.submitted = false;
    },
    // Save answers and calculate the score in one place
    submitQuiz: (state, action) => {
      state.userAnswers = action.payload;
      state.submitted = true;
      state.score = state.questions.filter((q, index) => action.payload[index] === q.answer).length;
    },
  },
});

export const { startQuiz, submitQuiz } = quizSlice.actions;
export default quizSlice.reducer;
