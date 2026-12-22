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
    await expect(section.getByRole("heading", { name: "Wine Vinhos" })).toBeVisible();
    await expect(section.getByRole("heading", { name: "GVBus" })).toBeVisible();
    await expect(section.getByText("at Globalsys").first()).toBeVisible();
    await expect(
      section.getByText(/Especially large events: volume sales/i),
    ).toBeVisible();
    await expect(section.getByText(/^\+\d+$/).first()).toBeVisible();
    await expect(section.getByRole("heading", { name: "Globalsys" })).toHaveCount(0);

    await section.getByRole("button", { name: "View details" }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("TypeORM", { exact: true })).toBeVisible();
    await dialog.getByRole("button", { name: "Close" }).click();
    await expect(dialog).toBeHidden();
  });

  test("company slider advances to the next card", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const section = page.locator("#projects");
    await section.scrollIntoViewIfNeeded();

    const next = section.getByRole("button", { name: "Next company" });
    await expect(next).toBeVisible();
    await next.click();
    await expect(section.getByRole("heading", { name: "GVBus" })).toBeVisible();
    await expect(section.getByRole("button", { name: "Previous company" })).toBeEnabled();
  });
});
