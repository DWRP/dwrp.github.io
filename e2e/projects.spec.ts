import { expect, test } from "@playwright/test";

test.describe("projects", () => {
  test("personal projects are visible and companies can be opened", async ({
    page,
  }) => {
    await page.goto("/en/");

    const section = page.locator("#projects");
    await section.scrollIntoViewIfNeeded();

    const personal = section.getByRole("tab", { name: "Personal projects" });
    const companies = section.getByRole("tab", { name: "Companies" });

    await expect(personal).toHaveAttribute("aria-selected", "true");
    await expect(section.getByRole("heading", { name: "APP IDEAS" })).toBeVisible();

    await companies.click();
    await expect(companies).toHaveAttribute("aria-selected", "true");
    await expect(section.getByRole("heading", { name: "Globalsys" })).toBeVisible();
    await expect(section.getByText(/headless CMS/i)).toBeVisible();
    await expect(section.getByRole("heading", { name: "APP IDEAS" })).toBeHidden();
  });
});
