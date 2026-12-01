import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
// Tailwind reset first, so App.css / stitch.css element rules still apply on the non-Stitch pages
import './index.css';
import App from './App.jsx';
import { store } from './store/store';
import { ExamProvider } from './context/ExamContext';
import { UserProvider } from './context/UserContext';
import { ThemeProvider } from './context/ThemeContext';

// Entry point for React DOM rendering (Redux store + contexts wrap the app)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <ExamProvider>
        <UserProvider>
          <ThemeProvider>
            <App />
          </ThemeProvider>
        </UserProvider>
      </ExamProvider>
    </Provider>
  </React.StrictMode>
);
