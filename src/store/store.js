import { configureStore } from '@reduxjs/toolkit';
import quizReducer from './quizSlice';

// Global Redux store for the app
export const store = configureStore({
  reducer: {
    quiz: quizReducer,
  },
});
