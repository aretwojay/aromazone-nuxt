import { expect, test } from "@playwright/test";

test.describe("Home Page", () => {
  test("should display the header with correct title", async ({ page }) => {
    await page.goto("/");

    // Check if the page title is present
    await expect(page.locator("h1")).toContainText("🎴 Mudae Nuxt");
    await expect(page.locator("p").first()).toContainText(
      "Roll for your favorite anime characters"
    );
  });

  test("should display the roll button", async ({ page }) => {
    await page.goto("/");

    // Check if roll button is visible
    const rollButton = page.getByRole("button", { name: /roll/i });
    await expect(rollButton).toBeVisible();
  });

  test("should display initial state message", async ({ page }) => {
    await page.goto("/");

    // Check initial state
    await expect(
      page.locator("text=Click the button to start rolling")
    ).toBeVisible();
  });

  test("should display footer stats", async ({ page }) => {
    await page.goto("/");

    // Check footer contains stats
    await expect(page.locator("text=Rolls remaining")).toBeVisible();
    await expect(page.locator("text=Next roll")).toBeVisible();
    await expect(page.locator("text=Claimed")).toBeVisible();
  });
});
