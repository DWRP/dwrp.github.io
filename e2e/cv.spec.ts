import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { visiblePanel } from "./root";

const locales = ["en", "pt-BR", "es", "zh-CN"] as const;

const skillsHeading = {
  en: "SKILLS",
  "pt-BR": "COMPETÊNCIAS",
  es: "COMPETENCIAS",
  "zh-CN": "技能",
} as const;

async function pdfText(locale: (typeof locales)[number]) {
  const file = join(process.cwd(), "out", "cv", `Douglas-Pardim-CV-${locale}.pdf`);
  const data = new Uint8Array(readFileSync(file));
  const doc = await getDocument({ data }).promise;
  const pages: string[] = [];

  for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber += 1) {
    const page = await doc.getPage(pageNumber);
    const content = await page.getTextContent();
    pages.push(
      content.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" "),
    );
  }

  return { pages: doc.numPages, text: pages.join("\n") };
}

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

      const extracted = await pdfText(locale);
      expect(extracted.pages).toBe(1);
      expect(extracted.text).toContain("Douglas Pardim");
      expect(extracted.text).toContain("Globalsys");
      expect(extracted.text).toContain(skillsHeading[locale]);
      expect(extracted.text).toContain("Next.js");
      expect(extracted.text).toContain("Vite");
      expect(extracted.text).toContain("NestJS");
      expect(extracted.text).toContain("React Native");
      expect(extracted.text).toContain("C#");
      expect(extracted.text).toContain("PostgreSQL");
      expect(extracted.text).toContain("MongoDB");
      expect(extracted.text).toContain("Docker");
      expect(extracted.text).toContain("CI/CD");
      expect(extracted.text).toContain("Git");
      expect(extracted.text).toContain("99695");
      expect(extracted.text).toContain("linkedin.com/in/douglas-pardim");
      expect(extracted.text).toContain("github.com/dwrp");
    });
  }
});
