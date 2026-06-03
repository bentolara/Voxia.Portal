import { describe, expect, it } from "vitest";

import { buildSessionHeaders } from "@/shared/session/session-store";

describe("buildSessionHeaders", () => {
  it("should map session context to mandatory api headers", () => {
    const headers = buildSessionHeaders({
      tenantId: "tenant-a",
      sessionId: "session-1",
      correlationId: "corr-1",
      userId: "user-1",
    });

    expect(headers).toEqual({
      "x-tenant-id": "tenant-a",
      "x-session-id": "session-1",
      "x-correlation-id": "corr-1",
      "x-user-id": "user-1",
    });
  });
});
