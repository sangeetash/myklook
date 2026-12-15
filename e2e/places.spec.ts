import { expect, test } from "@playwright/test";
import { places } from "../src/data/places";

test.describe("Places page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("places");
  });

  test("lists every attraction with its name and area", async ({ page }) => {
    await expect(page.getByTestId("place-card")).toHaveCount(places.length);

    const first = places[0];
    const firstCard = page.getByTestId("place-card").first();
    await expect(firstCard).toContainText(first.name);
    await expect(firstCard).toContainText(first.area);
  });
});
