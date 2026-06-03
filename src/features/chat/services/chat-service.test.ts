import { http, HttpResponse } from "msw";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";

import { sendAgentInteraction } from "@/features/chat/services/chat-service";
import { server } from "../../../../tests/msw/server";

describe("sendAgentInteraction", () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it("should return api response data", async () => {
    server.use(
      http.post("https://localhost:5000/api/v1/agents/interactions", async () =>
        HttpResponse.json({
          success: true,
          data: {
            reply: "Resposta de teste",
            intent: "GeneralInformation",
            tenantId: "default",
            sessionId: "s1",
            correlationId: "c1",
            utcTimestamp: "2026-01-01T00:00:00Z",
            respondingAgent: "Atendente",
          },
        }),
      ),
    );

    const result = await sendAgentInteraction("ola");
    expect(result.reply).toBe("Resposta de teste");
  });
});
