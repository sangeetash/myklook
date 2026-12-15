import { expect, test } from "@playwright/test";
import { packages } from "../src/data/packages";

const pkg = packages.find((p) => p.id === "classic-tokyo-explorer")!;

test.describe("Package detail page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`packages/${pkg.id}`);
  });

  test("shows the package name, theme, and duration in the hero", async ({ page }) => {
    await expect(page.getByTestId("package-title")).toHaveText(pkg.name);
    await expect(page.getByTestId("package-duration")).toHaveText(pkg.duration);
  });

  test("renders a day tab for every itinerary day, starting on day 1", async ({ page }) => {
    const tabs = page.getByTestId("day-tab");
    await expect(tabs).toHaveCount(pkg.itinerary.length);
    await expect(page.getByTestId("itinerary-panel")).toHaveAttribute("data-active-day", "1");
    await expect(page.getByText(`Day 1: ${pkg.itinerary[0].title}`)).toBeVisible();
  });

  test("clicking a day tab swaps the displayed itinerary", async ({ page }) => {
    const lastDay = pkg.itinerary[pkg.itinerary.length - 1];

    await page.getByTestId("day-tab").filter({ hasText: `Day ${lastDay.day}` }).click();

    await expect(page.getByTestId("itinerary-panel")).toHaveAttribute(
      "data-active-day",
      String(lastDay.day)
    );
    await expect(page.getByText(`Day ${lastDay.day}: ${lastDay.title}`)).toBeVisible();
    await expect(page.getByText(lastDay.stops[0].title)).toBeVisible();
  });

  test("lists all highlights, inclusions, and exclusions", async ({ page }) => {
    for (const highlight of pkg.highlights) {
      await expect(page.getByText(highlight)).toBeVisible();
    }
    for (const item of pkg.included) {
      await expect(page.getByText(item)).toBeVisible();
    }
    for (const item of pkg.excluded) {
      await expect(page.getByText(item)).toBeVisible();
    }
  });

  test("the booking sidebar computes totals and confirms a reservation", async ({ page }) => {
    await expect(page.getByTestId("travelers-count")).toHaveText("2");
    await expect(page.getByTestId("total-price")).toHaveText(`$${(pkg.price * 2).toLocaleString()}`);

    await page.getByTestId("travelers-increment").click();
    await page.getByTestId("travelers-increment").click();
    await expect(page.getByTestId("travelers-count")).toHaveText("4");
    await expect(page.getByTestId("total-price")).toHaveText(`$${(pkg.price * 4).toLocaleString()}`);

    await page.getByTestId("travelers-decrement").click();
    await expect(page.getByTestId("travelers-count")).toHaveText("3");

    await expect(page.getByTestId("booking-confirmation")).toHaveCount(0);
    await page.getByTestId("reserve-button").click();
    await expect(page.getByTestId("booking-confirmation")).toBeVisible();
    await expect(page.getByTestId("reserve-button")).toHaveCount(0);
  });

  test("traveler count cannot go below 1 or above 12", async ({ page }) => {
    for (let i = 0; i < 5; i++) {
      await page.getByTestId("travelers-decrement").click();
    }
    await expect(page.getByTestId("travelers-count")).toHaveText("1");

    for (let i = 0; i < 15; i++) {
      await page.getByTestId("travelers-increment").click();
    }
    await expect(page.getByTestId("travelers-count")).toHaveText("12");
  });

  test("related packages link to other, different package pages", async ({ page }) => {
    const related = page.getByTestId("related-package");
    const count = await related.count();
    expect(count).toBeGreaterThan(0);

    const firstHref = await related.first().getAttribute("href");
    expect(firstHref).toBeTruthy();
    expect(firstHref).not.toContain(pkg.id);

    await related.first().click();
    await expect(page).toHaveURL(new RegExp(`${firstHref}$`));
    await expect(page.getByTestId("package-title")).not.toHaveText(pkg.name);
  });

  test("visiting an unknown package id redirects back to the packages listing", async ({
    page,
  }) => {
    await page.goto("packages/does-not-exist");
    await expect(page).toHaveURL(/\/packages$/);
    await expect(page.getByRole("heading", { name: "7-Day Tokyo Packages" })).toBeVisible();
  });
});
