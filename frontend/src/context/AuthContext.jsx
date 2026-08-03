import { createContext, useContext, useState } from "react";
import { login as loginRequest } from "../api/accountApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem("auth");
    return stored ? JSON.parse(stored) : null;
  });

  function login(username, password) {
    return loginRequest(username, password).then((data) => {
      const nextAuth = {
        token: data.token,
        username: data.username,
        accountId: data.id,
        name: data.name,
      };
      localStorage.setItem("auth", JSON.stringify(nextAuth));
      setAuth(nextAuth);
      return nextAuth;
    });
  }

  function logout() {
    localStorage.removeItem("auth");
    setAuth(null);
  }

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
