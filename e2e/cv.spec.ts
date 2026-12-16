import { expect, test } from "@playwright/test";
import { visiblePanel } from "./root";

const locales = ["en", "pt-BR", "es", "zh-CN"] as const;

test.describe("cv", () => {
  for (const locale of locales) {
    test(`${locale} download links to a generated pdf`, async ({ page, request }) => {
      await page.addInitScript((lang) => {
        localStorage.setItem("locale", lang);
      }, locale);
      await page.goto("/");

      const link = visiblePanel(page).locator("#home a[download]");
      await expect(link).toHaveAttribute(
        "href",
        `/cv/Douglas-Pardim-CV-${locale}.pdf`,
      );

      const response = await request.get(`/cv/Douglas-Pardim-CV-${locale}.pdf`);
      expect(response.status()).toBe(200);
      const body = await response.body();
      expect(body.subarray(0, 4).toString()).toBe("%PDF");
    });
  }
});
