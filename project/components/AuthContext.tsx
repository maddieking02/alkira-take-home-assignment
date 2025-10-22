"use client";
import React, { createContext, useContext, useState } from "react";
import axios from "axios";

type User = { email: string; role: "readonly"|"readwrite" } | null;
type Ctx = {
  user: User;
  setUser: (u: User) => void;
  logout: () => Promise<void>;
};

const AuthCtx = createContext<Ctx | undefined>(undefined);

export default function AuthContext({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);

  async function logout() {
    // post to logout
  }

  return (
    <AuthCtx.Provider value={{ user, setUser, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used inside AuthContext");
  return ctx;
}