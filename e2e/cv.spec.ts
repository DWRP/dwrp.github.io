import { expect, test } from "@playwright/test";

const locales = ["en", "pt-BR", "es", "zh-CN"] as const;

test.describe("cv", () => {
  for (const locale of locales) {
    test(`${locale} download links to a generated pdf`, async ({ page, request }) => {
      await page.goto(`/${locale}/`);

      const link = page.locator("#home a[download]");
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
