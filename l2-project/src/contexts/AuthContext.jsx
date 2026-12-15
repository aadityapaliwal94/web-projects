import { createContext, useContext, useEffect, useState } from "react";
import { login as loginRequest, fetchMe } from "../services/authService";
import { clearToken, getToken, setToken } from "../services/authToken";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [email, setEmail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    if (!getToken()) {
      setLoading(false);
      return;
    }

    fetchMe()
      .then((response) => {
        if (!cancelled) {
          setEmail(response.data?.email || null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          clearToken();
          setEmail(null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (credentials) => {
    const response = await loginRequest(credentials);
    setToken(response.data.token);
    setEmail(response.data.email);
  };

  const logout = () => {
    clearToken();
    setEmail(null);
  };

  const value = {
    email,
    isAuthenticated: Boolean(email),
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
