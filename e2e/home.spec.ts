import { test, expect } from "@playwright/test";

test("opens the home page and verifies the main heading is visible", async ({ page }) => {
  await page.goto("/");

  const heading = page.getByRole("heading", { name: /sally's next\.js portfolio/i });
  await expect(heading).toBeVisible();
});
