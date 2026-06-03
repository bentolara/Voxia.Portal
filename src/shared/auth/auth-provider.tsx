"use client";

import { useEffect } from "react";

import { useAuthStore } from "@/shared/auth/auth-store";
import { useSessionStore } from "@/shared/session/session-store";

export function AuthProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const initialize = useAuthStore((state) => state.initialize);
  const user = useAuthStore((state) => state.user);
  const setUserId = useSessionStore((state) => state.setUserId);

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    if (user) {
      setUserId(user.id);
    }
  }, [setUserId, user]);

  return children;
}
