import { afterEach, describe, expect, it } from "vitest";

import { readPersistedAuth } from "@/shared/auth/auth-cookie";

const storedUser = { id: "usr-1", name: "Operador", role: "operador" } as const;

describe("readPersistedAuth", () => {
  afterEach(() => {
    window.localStorage.clear();
    document.cookie = "vp_auth=; Path=/; Max-Age=0; SameSite=Lax";
  });

  it("should return auth from localStorage when available", () => {
    window.localStorage.setItem("vp_auth", JSON.stringify(storedUser));

    expect(readPersistedAuth()).toEqual(storedUser);
  });

  it("should fallback to cookie when localStorage is empty", () => {
    document.cookie = `vp_auth=${encodeURIComponent(JSON.stringify(storedUser))}; Path=/; SameSite=Lax`;

    expect(readPersistedAuth()).toEqual(storedUser);
  });
});
