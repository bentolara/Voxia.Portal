import { apiClient } from "@/shared/api/http-client";
import { unwrapApiResponse } from "@/shared/api/error";
import type { ApiResponse, RequestHandoffResponse } from "@/shared/types/api";

export interface RequestHandoffPayload {
  conversationId: string;
  contactPhone: string;
  reason?: string;
}

export async function requestHandoff(payload: RequestHandoffPayload): Promise<RequestHandoffResponse> {
  const response = await apiClient.post<ApiResponse<RequestHandoffResponse>>("/handoff/request", payload);
  return unwrapApiResponse(response.data);
}
