import { test, expect } from "@playwright/test";

test("unknown routes return the branded recovery experience with a real 404", async ({ page }) => {
  const missingPath = "/this-route-does-not-exist";
  const response = await page.goto(missingPath);

  expect(response?.status()).toBe(404);
  expect(new URL(page.url()).pathname).toBe(missingPath);
  await expect(page.getByRole("heading", { name: "This route isn’t part of the action layer." })).toBeVisible();
  await expect(page.getByRole("img", { name: "Aliigo Action Layer route map" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Return to the experiment" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "Open diagnostics" })).toHaveAttribute("href", "/diagnostics");
  await expect(page.getByRole("contentinfo")).toContainText("Aliigo Action Layer");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);

  const viewport = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(viewport.scrollWidth).toBeLessThanOrEqual(viewport.innerWidth + 1);
});
