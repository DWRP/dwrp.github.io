import { expect, test } from "@playwright/test";

const locales = [
  { path: "/en/", lang: "en", hero: /Fullstack Developer/i, label: "English" },
  {
    path: "/pt-BR/",
    lang: "pt-BR",
    hero: /Desenvolvedor Fullstack/i,
    label: "Português",
  },
  {
    path: "/es/",
    lang: "es",
    hero: /Desarrollador Fullstack/i,
    label: "Español",
  },
  { path: "/zh-CN/", lang: "zh-CN", hero: /全栈/, label: "中文" },
] as const;

test.describe("i18n", () => {
  for (const locale of locales) {
    test(`${locale.path} renders localized content without loading spinner`, async ({
      page,
    }) => {
      await page.goto(locale.path);

      await expect(page.locator("html")).toHaveAttribute("lang", locale.lang);
      await expect(page.getByRole("status")).toHaveCount(0);
      await expect(page.locator("#home")).toBeVisible();
      await expect(page.locator("#home")).toContainText(locale.hero);
      await expect(page.getByLabel("Language")).toContainText(locale.label);
    });
  }

  test("language switcher navigates to another locale URL", async ({
    page,
  }) => {
    await page.goto("/en/");

    await page.getByLabel("Language").click();
    await page.getByRole("option", { name: "Portuguese" }).click();

    await expect(page).toHaveURL(/\/pt-BR\/?/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.locator("#home")).toContainText(/Desenvolvedor Fullstack/i);
    await expect(page.getByLabel("Language")).toContainText("Português");
  });

  test("root follows the browser language on the first visit", async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: "pt-BR" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/pt-BR\/?/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.getByLabel("Language")).toContainText("Português");
    await context.close();
  });

  test("root remembers the last chosen locale", async ({ page }) => {
    await page.goto("/es/");
    await expect(page.getByLabel("Language")).toContainText("Español");
    await page.goto("/");
    await expect(page).toHaveURL(/\/es\/?/);
    await expect(page.getByLabel("Language")).toContainText("Español");
  });

  test("english browser still opens english", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/en\/?/);
    await expect(page.getByLabel("Language")).toContainText("English");
  });
});
