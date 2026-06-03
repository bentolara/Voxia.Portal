import type { ApiErrorResponse } from "@/shared/types/api";

export function logInfo(event: string, details?: Record<string, unknown>): void {
  console.info(`[portal] ${event}`, details ?? {});
}

export function logError(event: string, error: ApiErrorResponse, details?: Record<string, unknown>): void {
  console.error(`[portal] ${event}`, { ...details, ...error });
}
