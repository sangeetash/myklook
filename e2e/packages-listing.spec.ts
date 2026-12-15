import { expect, test } from "@playwright/test";
import { packages, themes } from "../src/data/packages";

test.describe("Packages listing page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("packages");
  });

  test("lists every package by default", async ({ page }) => {
    await expect(page.getByTestId("package-card")).toHaveCount(packages.length);
  });

  test("shows a filter chip for every theme", async ({ page }) => {
    await expect(page.getByTestId("theme-filter")).toHaveCount(themes.length);
  });

  for (const theme of themes.filter((t) => t !== "All")) {
    test(`filtering by "${theme}" shows only matching packages`, async ({ page }) => {
      const expectedCount = packages.filter((p) => p.theme === theme).length;

      await page.getByTestId("theme-filter").filter({ hasText: theme }).click();
      await expect(page.getByTestId("package-card")).toHaveCount(expectedCount);
    });
  }

  test("returning to 'All' restores the full list", async ({ page }) => {
    await page.getByTestId("theme-filter").filter({ hasText: "Luxury" }).click();
    await expect(page.getByTestId("package-card")).toHaveCount(
      packages.filter((p) => p.theme === "Luxury").length
    );

    await page.getByTestId("theme-filter").filter({ hasText: "All" }).click();
    await expect(page.getByTestId("package-card")).toHaveCount(packages.length);
  });

  test("every package card advertises the 7-day / 6-night duration", async ({ page }) => {
    const cards = page.getByTestId("package-card");
    const count = await cards.count();
    for (let i = 0; i < count; i++) {
      await expect(cards.nth(i)).toContainText("7 days / 6 nights");
    }
  });
});
