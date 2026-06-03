import axios, { type AxiosError } from "axios";

import { toApiClientError } from "@/shared/api/error";
import { useSessionStore } from "@/shared/session/session-store";
import { createId } from "@/shared/utils/ids";

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1";

export const apiClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const state = useSessionStore.getState();
  state.ensureInitialized();

  const correlationId = createId();
  state.setCorrelationId(correlationId);

  config.headers.set("x-tenant-id", state.tenantId);
  config.headers.set("x-session-id", state.sessionId);
  config.headers.set("x-correlation-id", correlationId);
  config.headers.set("x-user-id", state.userId);

  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    const correlationId = response.headers["x-correlation-id"];
    if (typeof correlationId === "string" && correlationId.length > 0) {
      useSessionStore.getState().setCorrelationId(correlationId);
    }
    return response;
  },
  (error: AxiosError) => Promise.reject(toApiClientError(error)),
);
