import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Context API: the student's name, set on the Dashboard and shown in the Navbar
const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [name, setName] = useLocalStorage('name', '');

  return (
    <UserContext.Provider value={{ name, setName }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
