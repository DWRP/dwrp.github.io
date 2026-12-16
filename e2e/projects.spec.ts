import { expect, test } from "@playwright/test";

test.describe("projects", () => {
  test("personal projects and client cards are both visible", async ({
    page,
  }) => {
    await page.goto("/");

    const section = page.locator("#projects");
    await section.scrollIntoViewIfNeeded();

    await expect(section.getByRole("tab")).toHaveCount(0);
    await expect(section.getByRole("heading", { name: "APP IDEAS" })).toBeVisible();
    await expect(section.getByRole("heading", { name: "Companies served" })).toBeVisible();
    await expect(section.getByRole("heading", { name: "Wine" })).toBeVisible();
    await expect(section.getByText(/large events/i)).toBeVisible();
    await expect(section.getByRole("heading", { name: "Globalsys" })).toHaveCount(0);
  });
});
