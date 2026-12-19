import { expect, test, type Page } from "@playwright/test";
import { visiblePanel } from "./root";

const viewports = [
  { name: "narrow", width: 320, height: 700 },
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "laptop", width: 1024, height: 768 },
  { name: "desktop", width: 1280, height: 800 },
] as const;

async function assertNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
    };
  });

  expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);
}

test.describe("responsive", () => {
  for (const viewport of viewports) {
    test(`${viewport.name} shows key sections without horizontal overflow`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });
      await page.goto("/");

      const panel = visiblePanel(page);
      await expect(panel.locator("#home")).toBeVisible();
      await expect(panel.locator("#about")).toBeVisible();
      await expect(panel.locator("#experience")).toBeVisible();
      await expect(panel.locator("#education")).toBeVisible();
      await expect(panel.locator("#projects")).toBeVisible();
      await expect(panel.locator("#contact")).toBeVisible();
      await expect(panel.locator("header")).toBeVisible();
      await assertNoHorizontalOverflow(page);

      if (viewport.width < 1024) {
        await expect(
          panel.getByRole("button", { name: "Open menu" }),
        ).toBeVisible();
      } else {
        await expect(panel.getByRole("navigation", { name: "Primary" })).toBeVisible();
        await expect(
          panel.getByRole("button", { name: "Open menu" }),
        ).toBeHidden();
      }
    });
  }

  test("portuguese copy does not overflow", async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("locale", "pt-BR");
    });

    for (const viewport of viewports) {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });
      await page.goto("/");
      await expect(page.locator("#home h1")).toBeVisible();
      await assertNoHorizontalOverflow(page);
    }
  });

  test("mobile navigation opens and closes", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const panel = visiblePanel(page);
    const openButton = panel.getByRole("button", { name: "Open menu" });
    await expect(openButton).toBeVisible();
    await openButton.click();

    const dialog = panel.getByRole("dialog", { name: "Mobile navigation" });
    await expect(dialog).toBeVisible();
    const dialogBox = await dialog.boundingBox();
    expect(dialogBox?.height ?? 0).toBeGreaterThan(400);

    const aboutLink = dialog.getByRole("link", { name: /about/i });
    await expect(aboutLink).toBeVisible();
    await aboutLink.click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#about/);

    await openButton.click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Close menu" }).click();
    await expect(dialog).toBeHidden();
  });

  test("experience and education are marked in the menu", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const nav = visiblePanel(page).getByRole("navigation", { name: "Primary" });

    await page.locator("#experience").evaluate((element) => {
      element.scrollIntoView({ block: "center" });
    });
    await expect(nav.getByRole("link", { name: "Experience" })).toHaveClass(
      /text-primary/,
    );

    await page.locator("#education").evaluate((element) => {
      element.scrollIntoView({ block: "center" });
    });
    await expect(nav.getByRole("link", { name: "Education" })).toHaveClass(
      /text-primary/,
    );
  });
});
