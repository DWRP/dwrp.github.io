import { expect, test } from "@playwright/test";
import { expectRootPath, visiblePanel } from "./root";

const locales = [
  {
    lang: "en",
    hero: /Fullstack Developer/i,
    greeting: /Hi, I'm/i,
    label: "English",
    language: "Language",
  },
  {
    lang: "pt-BR",
    hero: /Desenvolvedor Fullstack/i,
    greeting: /Olá, eu sou/i,
    label: "Português",
    language: "Idioma",
  },
  {
    lang: "es",
    hero: /Desarrollador Fullstack/i,
    greeting: /Hola, soy/i,
    label: "Español",
    language: "Idioma",
  },
  {
    lang: "zh-CN",
    hero: /全栈/,
    greeting: /你好，我是/,
    label: "中文",
    language: "语言",
  },
] as const;

test.describe("i18n", () => {
  for (const locale of locales) {
    test(`${locale.lang} renders on / without a locale prefix`, async ({
      page,
    }) => {
      await page.addInitScript((lang) => {
        localStorage.setItem("locale", lang);
      }, locale.lang);
      await page.goto("/");

      await expectRootPath(page);
      await expect(page.locator("html")).toHaveAttribute("lang", locale.lang);
      await expect(page.getByRole("status")).toHaveCount(0);
      await expect(page.locator("#home")).toBeVisible();
      await expect(page.locator("#home")).toContainText(locale.greeting);
      await expect(page.locator("#home")).toContainText("Douglas Pardim");
      await expect(page.locator("#home")).toContainText(locale.hero);
      await expect(visiblePanel(page).getByLabel(locale.language)).toContainText(
        locale.label,
      );
    });
  }

  test("language switch keeps the URL at /", async ({ page }) => {
    await page.goto("/");

    await visiblePanel(page).getByLabel("Language").click();
    await page.getByRole("option", { name: "Portuguese" }).click();

    await expectRootPath(page);
    await expect(page).not.toHaveURL(/\/pt-BR/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.locator("#home")).toContainText(/Desenvolvedor Fullstack/i);
    await expect(page.locator("#home")).toContainText(/Olá, eu sou/i);
    await expect(visiblePanel(page).getByLabel("Idioma")).toContainText(
      "Português",
    );
  });

  test("root follows the browser language on the first visit", async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: "pt-BR" });
    const page = await context.newPage();
    await page.goto("/");
    await expectRootPath(page);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.locator("#home")).toContainText(/Olá, eu sou/i);
    await expect(visiblePanel(page).getByLabel("Idioma")).toContainText(
      "Português",
    );
    await context.close();
  });

  test("a legacy prefixed URL returns to / and keeps that language", async ({
    page,
  }) => {
    await page.goto("/es/");
    await expectRootPath(page);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(visiblePanel(page).getByLabel("Idioma")).toContainText(
      "Español",
    );

    await page.goto("/");
    await expectRootPath(page);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(visiblePanel(page).getByLabel("Idioma")).toContainText(
      "Español",
    );
  });

  test("english browser still opens english at /", async ({ page }) => {
    await page.goto("/");
    await expectRootPath(page);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("#home")).toContainText(/Hi, I'm/i);
    await expect(visiblePanel(page).getByLabel("Language")).toContainText(
      "English",
    );
  });
});
