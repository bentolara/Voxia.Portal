import axios from "axios";

import type { ApiErrorResponse, ApiResponse } from "@/shared/types/api";

export class ApiClientError extends Error {
  readonly code: string;
  readonly status?: number;
  readonly correlationId?: string;

  constructor(message: string, code: string, status?: number, correlationId?: string) {
    super(message);
    this.name = "ApiClientError";
    this.code = code;
    this.status = status;
    this.correlationId = correlationId;
  }
}

export function unwrapApiResponse<T>(response: ApiResponse<T>): T {
  if (response.success && response.data) {
    return response.data;
  }

  const firstError = response.errors?.[0];
  throw new ApiClientError(
    firstError?.message ?? "Nao foi possivel processar sua solicitacao.",
    firstError?.code ?? "unknown_error",
    undefined,
    firstError?.correlationId ?? undefined,
  );
}

export function toApiClientError(error: unknown): ApiClientError {
  if (error instanceof ApiClientError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    const apiResponse = error.response?.data as ApiResponse<unknown> | undefined;
    const firstError = apiResponse?.errors?.[0];

    return new ApiClientError(
      firstError?.message ?? error.message ?? "Nao foi possivel processar sua solicitacao.",
      firstError?.code ?? "http_error",
      error.response?.status,
      firstError?.correlationId ?? error.response?.headers?.["x-correlation-id"],
    );
  }

  return new ApiClientError("Nao foi possivel processar sua solicitacao.", "unknown_error");
}

export function normalizeApiError(error: unknown): ApiErrorResponse {
  const apiError = toApiClientError(error);
  return {
    code: apiError.code,
    message: apiError.message,
    correlationId: apiError.correlationId,
  };
}
