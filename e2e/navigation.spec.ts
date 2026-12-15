import { expect, test } from "@playwright/test";

test.describe("Primary navigation", () => {
  test("navbar links move between Home, Packages, and Places", async ({ page }) => {
    await page.goto("./");

    await page.getByTestId("nav-packages").click();
    await expect(page).toHaveURL(/\/packages$/);
    await expect(page.getByTestId("nav-packages")).toHaveClass(/text-rose-600/);

    await page.getByTestId("nav-places").click();
    await expect(page).toHaveURL(/\/places$/);
    await expect(page.getByTestId("nav-places")).toHaveClass(/text-rose-600/);

    await page.getByTestId("nav-home").click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByTestId("nav-home")).toHaveClass(/text-rose-600/);
  });

  test("logo always returns to the home page", async ({ page }) => {
    await page.goto("places");
    await page.getByTestId("nav-logo").click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("'Book a Trip' CTA in the navbar goes to the packages listing", async ({ page }) => {
    await page.goto("./");
    await page.getByTestId("nav-book-cta").click();
    await expect(page).toHaveURL(/\/packages$/);
  });

  test("an unknown route renders the not-found page with a way back home", async ({ page }) => {
    await page.goto("this-route-does-not-exist");
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
    await page.getByRole("link", { name: "Back to Home" }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});
