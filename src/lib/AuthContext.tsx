"use client";

import { createContext, useContext, useSyncExternalStore, useCallback } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_USER = "admin";
const ADMIN_PASS = "volley2026";

let authState = false;
const listeners = new Set<() => void>();

function subscribeAuth(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getAuthSnapshot() {
  return authState;
}

function getAuthServerSnapshot() {
  return false;
}

function setAuth(value: boolean) {
  authState = value;
  if (value) {
    sessionStorage.setItem("volleyfans_auth", "true");
  } else {
    sessionStorage.removeItem("volleyfans_auth");
  }
  listeners.forEach((l) => l());
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useSyncExternalStore(subscribeAuth, getAuthSnapshot, getAuthServerSnapshot);

  const login = useCallback((username: string, password: string): boolean => {
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      setAuth(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setAuth(false);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
