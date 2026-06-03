"use client";

import { useEffect } from "react";

import { useSessionStore } from "@/shared/session/session-store";

export function SessionProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const ensureInitialized = useSessionStore((state) => state.ensureInitialized);

  useEffect(() => {
    ensureInitialized();
  }, [ensureInitialized]);

  return children;
}
