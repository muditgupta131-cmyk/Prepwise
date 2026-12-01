import React, { createContext, useContext, useEffect, useState } from 'react';

// Context API: dark/light theme shared by the whole app (toggle button lives in Navbar)
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  // Put the theme on <html> so CSS can read it, and remember it after refresh
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook to read the theme context
export function useTheme() {
  return useContext(ThemeContext);
}
