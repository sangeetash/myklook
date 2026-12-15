import { expect, test } from "@playwright/test";

test.describe("Mobile layout", () => {
  test("home page has no horizontal overflow on a phone-sized viewport", async ({ page }) => {
    await page.goto("./");

    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));

    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
  });

  test("package detail page remains usable on a phone-sized viewport", async ({ page }) => {
    await page.goto("packages/classic-tokyo-explorer");

    await expect(page.getByTestId("package-title")).toBeVisible();
    await expect(page.getByTestId("reserve-button")).toBeVisible();

    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
  });
});
