import { apiClient } from "@/shared/api/http-client";
import { unwrapApiResponse } from "@/shared/api/error";
import type { AgentInteractionResponse, ApiResponse } from "@/shared/types/api";

export async function sendAgentInteraction(message: string): Promise<AgentInteractionResponse> {
  const response = await apiClient.post<ApiResponse<AgentInteractionResponse>>("/agents/interactions", { message });
  return unwrapApiResponse(response.data);
}
