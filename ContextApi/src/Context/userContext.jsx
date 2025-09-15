// Context/userContext.jsx
import { createContext, useState } from "react";

export const userContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    Email: "",
    Password: ""
  });

  return (
    <userContext.Provider value={{ user, setUser }}>
      {children}
    </userContext.Provider>
  );
}
