import { apiClient } from "@/shared/api/http-client";
import { unwrapApiResponse } from "@/shared/api/error";
import type { ApiResponse, DashboardOverviewResponse } from "@/shared/types/api";

interface DashboardFilters {
  from?: string;
  to?: string;
  status?: "Open" | "InHandoff" | "Closed";
  limit?: number;
}

export async function getDashboardOverview(filters: DashboardFilters): Promise<DashboardOverviewResponse> {
  const response = await apiClient.get<ApiResponse<DashboardOverviewResponse>>("/dashboard/overview", {
    params: {
      from: filters.from || undefined,
      to: filters.to || undefined,
      status: filters.status || undefined,
      limit: filters.limit || 20,
    },
  });

  return unwrapApiResponse(response.data);
}
