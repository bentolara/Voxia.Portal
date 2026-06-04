import { expect, test, type Page } from "@playwright/test";

function encodeAuthCookie(user: { id: string; name: string; role: "admin" | "operador" | "viewer" }) {
  return encodeURIComponent(JSON.stringify(user));
}

async function setAuthCookie(page: Page, role: "admin" | "operador" | "viewer" = "operador") {
  await page.context().addCookies([
    {
      name: "vp_auth",
      value: encodeAuthCookie({ id: "usr-e2e", name: "E2E User", role }),
      domain: "127.0.0.1",
      path: "/",
      httpOnly: false,
      sameSite: "Lax",
    },
  ]);
}

test("deve abrir login", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "Acesso ao Voxia Portal" })).toBeVisible();
});

test("deve navegar em rotas protegidas no desktop", async ({ page }) => {
  await setAuthCookie(page, "operador");

  await page.goto("/chat");
  await expect(page.getByRole("heading", { name: "Chat com Agente" })).toBeVisible();

  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/dashboard$/);

  await page.goto("/handoff");
  await expect(page.getByRole("heading", { name: "Solicitar Handoff" })).toBeVisible();

  await page.goto("/templates");
  await expect(page.getByRole("heading", { name: "Templates WhatsApp" })).toBeVisible();
});

test("deve abrir menu mobile em rota protegida", async ({ page }) => {
  await setAuthCookie(page, "operador");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/chat");

  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
});
