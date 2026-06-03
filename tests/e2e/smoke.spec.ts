import { expect, test } from "@playwright/test";

test("deve abrir login", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "Acesso ao Voxia Portal" })).toBeVisible();
});
