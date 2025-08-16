import { createContext, useContext, useEffect, useState } from "react";
import { authAPI } from "../services/api.mjs";

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    check();
  }, []);

  async function check() {
    try {
      const response = await authAPI.check();
      if (response.authenticated) {
        setUser(response.user);
      }
    } catch (error) {
      console.error("Auth check failed", error);
    } finally {
      setLoading(false);
    }
  }

  async function login(username, password) {
    setLoading(true);
    try {
      const user = await authAPI.login(username, password);
      setUser(user);
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    setLoading(true);
    try {
      await authAPI.logout();
      setUser(null);
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  }

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
