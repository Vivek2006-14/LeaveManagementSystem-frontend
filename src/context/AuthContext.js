import React, { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

function storeSession(data) {
  localStorage.setItem("token", data.token);
  const userInfo = {
    userId: data.userId,
    username: data.username,
    fullName: data.fullName,
    email: data.email,
    role: data.role,
  };
  localStorage.setItem("user", JSON.stringify(userInfo));
  return userInfo;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (username, password) => {
    const { data } = await api.post("/auth/login", { username, password });
    const userInfo = storeSession(data);
    setUser(userInfo);
    return userInfo;
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    const userInfo = storeSession(data);
    setUser(userInfo);
    return userInfo;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
