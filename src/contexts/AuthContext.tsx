"use client";
import { api } from "@/lib/api";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react"; 

const AuthContext = createContext(null);

// Safely read from localStorage (client-only)
function readStoredUser() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (!raw || !token) return null;
    const parsed = JSON.parse(raw);
    // "null" string parses to null — reject that
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  // Synchronously seed user from localStorage (avoids first-render flicker)
  const [user, setUser] = useState(readStoredUser);
  const [loading, setLoading] = useState(false);

  // Keep in sync if another tab logs in/out
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "user" || e.key === "token") {
        setUser(readStoredUser());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const persist = (userData, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  // Extract { user, token } from either response shape
  const extractAuthPayload = (res) => {
    const payload = res?.data?.data ?? res?.data;
    const userData = payload?.user;
    const token = payload?.token;
    if (!userData || !token) {
      throw new Error("Server did not return user or token");
    }
    return { user: userData, token };
  };

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    const { user: u, token } = extractAuthPayload(res);
    return persist(u, token);
  };

  const register = async (payload) => {
    const res = await api.post("/auth/register", payload);
    const { user: u, token } = extractAuthPayload(res);
    return persist(u, token);
  };

  const loginWithGoogle = async (idToken) => {
    const res = await api.post("/auth/google", { idToken });
    const { user: u, token } = extractAuthPayload(res);
    return persist(u, token);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  // Force re-read from localStorage (used after navigation if needed)
  const syncUser = useCallback(() => {
    const stored = readStoredUser();
    setUser(stored);
    return stored;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        loginWithGoogle,
        logout,
        syncUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
