import React, { createContext, useContext, useEffect, useState } from 'react';

// Context API: the student's name, set on the Dashboard and shown in the Navbar
const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [name, setName] = useState(localStorage.getItem('name') || '');

  // Remember the name after refresh (no backend needed)
  useEffect(() => {
    localStorage.setItem('name', name);
  }, [name]);

  return (
    <UserContext.Provider value={{ name, setName }}>
      {children}
    </UserContext.Provider>
  );
}

// Custom hook to read the user context
export function useUser() {
  return useContext(UserContext);
}
