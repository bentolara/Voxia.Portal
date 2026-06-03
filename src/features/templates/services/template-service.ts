import { z } from "zod";

import { apiClient } from "@/shared/api/http-client";
import { unwrapApiResponse } from "@/shared/api/error";
import type { ApiResponse, RegisterWhatsAppTemplateResponse } from "@/shared/types/api";

export const templateSchema = z.object({
  name: z.string().min(2, "Nome deve ter no minimo 2 caracteres."),
  body: z.string().min(3, "Corpo deve ter no minimo 3 caracteres."),
  status: z.enum(["Pending", "Approved", "Rejected"]),
});

export type RegisterTemplatePayload = z.infer<typeof templateSchema>;

export async function registerTemplate(
  payload: RegisterTemplatePayload,
): Promise<RegisterWhatsAppTemplateResponse> {
  const validatedPayload = templateSchema.parse(payload);
  const response = await apiClient.post<ApiResponse<RegisterWhatsAppTemplateResponse>>(
    "/whatsapp/templates",
    validatedPayload,
  );
  return unwrapApiResponse(response.data);
}
