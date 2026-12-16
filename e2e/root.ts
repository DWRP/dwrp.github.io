import { expect, type Page } from "@playwright/test";

export function visiblePanel(page: Page) {
  return page.locator("[data-locale-panel]:visible");
}

export async function expectRootPath(page: Page) {
  await expect.poll(() => new URL(page.url()).pathname).toBe("/");
}
