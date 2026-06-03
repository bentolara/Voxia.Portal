import { create } from "zustand";

import { createId } from "@/shared/utils/ids";

export interface SessionContext {
  tenantId: string;
  sessionId: string;
  correlationId: string;
  userId: string;
}

interface SessionState extends SessionContext {
  ensureInitialized: () => void;
  setTenantId: (tenantId: string) => void;
  setUserId: (userId: string) => void;
  setCorrelationId: (correlationId: string) => void;
}

const defaultTenantId = process.env.NEXT_PUBLIC_DEFAULT_TENANT_ID ?? "default";
const defaultUserId = process.env.NEXT_PUBLIC_DEFAULT_USER_ID ?? "portal-user";

export const useSessionStore = create<SessionState>((set, get) => ({
  tenantId: defaultTenantId,
  sessionId: "",
  correlationId: "",
  userId: defaultUserId,
  ensureInitialized: () => {
    const current = get();
    if (current.sessionId && current.correlationId) {
      return;
    }

    set({
      sessionId: current.sessionId || createId(),
      correlationId: current.correlationId || createId(),
    });
  },
  setTenantId: (tenantId) => set({ tenantId: tenantId.trim() || defaultTenantId }),
  setUserId: (userId) => set({ userId: userId.trim() || defaultUserId }),
  setCorrelationId: (correlationId) => set({ correlationId }),
}));

export function buildSessionHeaders(context: SessionContext): Record<string, string> {
  return {
    "x-tenant-id": context.tenantId,
    "x-session-id": context.sessionId,
    "x-correlation-id": context.correlationId,
    "x-user-id": context.userId,
  };
}
