import { create } from "zustand";

import { clearAuthPersistence, persistAuth, readPersistedAuth } from "@/shared/auth/auth-cookie";
import type { AuthUser } from "@/shared/types/auth";

interface AuthState {
  user: AuthUser | null;
  initialized: boolean;
  initialize: () => void;
  hydrateFromServer: (user: AuthUser) => void;
  login: (user: AuthUser) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  initialized: false,
  initialize: () => {
    const existing = readPersistedAuth();
    set({ user: existing, initialized: true });
  },
  hydrateFromServer: (user) => {
    set({ user, initialized: true });
  },
  login: (user) => {
    persistAuth(user);
    set({ user, initialized: true });
  },
  logout: () => {
    clearAuthPersistence();
    set({ user: null, initialized: true });
  },
}));
