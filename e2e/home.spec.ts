import { expect, test } from "@playwright/test";
import { packages } from "../src/data/packages";

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("shows the hero and key stats", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /7 Days in Tokyo/i })).toBeVisible();

    const curatedPackagesStat = page
      .getByTestId("stat-card")
      .filter({ hasText: "Curated Packages" });
    await expect(curatedPackagesStat).toContainText(`${packages.length}`);
  });

  test("has a correct page title", async ({ page }) => {
    await expect(page).toHaveTitle(/TokyoGo/);
  });

  test("renders a set of featured package cards that link into detail pages", async ({
    page,
  }) => {
    const cards = page.getByTestId("package-card");
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThanOrEqual(packages.length);

    const firstCard = cards.first();
    const packageId = await firstCard.getAttribute("data-package-id");
    expect(packageId).toBeTruthy();

    await firstCard.click();
    await expect(page).toHaveURL(new RegExp(`/packages/${packageId}$`));
    await expect(page.getByTestId("package-title")).toBeVisible();
  });

  test("'Browse 7-Day Packages' CTA navigates to the packages listing", async ({ page }) => {
    await page.getByRole("link", { name: "Browse 7-Day Packages" }).click();
    await expect(page).toHaveURL(/\/packages$/);
    await expect(page.getByRole("heading", { name: "7-Day Tokyo Packages" })).toBeVisible();
  });

  test("'Explore Top Places' CTA navigates to the places page", async ({ page }) => {
    await page.getByRole("link", { name: "Explore Top Places" }).click();
    await expect(page).toHaveURL(/\/places$/);
    await expect(page.getByRole("heading", { name: "Top Tokyo Attractions" })).toBeVisible();
  });
});
