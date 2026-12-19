import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import React from "react";
import {
  Document,
  Font,
  Page,
  StyleSheet,
  Text,
  View,
  renderToFile,
} from "@react-pdf/renderer";
import subsetFont from "subset-font";
import {
  CERT_IDS,
  DEGREE_IDS,
  JOB_IDS,
  cvFileName,
  fillTemplate,
  getYearsOfExperience,
} from "../src/lib/career.ts";
import { siteConfig } from "../src/lib/siteConfig.ts";

const LOCALES = ["en", "pt-BR", "es", "zh-CN"];
const FONT_DIR = join(process.cwd(), "scripts", "fonts");
const OUT_DIR = join(process.cwd(), "out", "cv");

const FONTS = {
  regular:
    "https://github.com/googlefonts/noto-fonts/raw/main/hinted/ttf/NotoSans/NotoSans-Regular.ttf",
  bold: "https://github.com/googlefonts/noto-fonts/raw/main/hinted/ttf/NotoSans/NotoSans-Bold.ttf",
  sc: "https://github.com/googlefonts/noto-cjk/raw/main/Sans/SubsetOTF/SC/NotoSansSC-Regular.otf",
};

const h = React.createElement;

const CJK = /\p{Script=Han}/u;
const CJK_SEGMENT = /[^\p{Script=Han}]*[\p{Script=Han}][^\p{Script=Han}]*|[^\p{Script=Han}]+/gu;

Font.registerHyphenationCallback((word) => {
  const parts = CJK.test(word) ? word.match(CJK_SEGMENT) || [word] : [word];
  return parts.map((string) => ({ string, hyphen: null }));
});

async function download(url, destination) {
  if (existsSync(destination)) return;
  mkdirSync(FONT_DIR, { recursive: true });
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: ${response.status}`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  writeFileSync(destination, bytes);
}

function loadMessages(locale) {
  const file = join(process.cwd(), "messages", `${locale}.json`);
  return JSON.parse(readFileSync(file, "utf8")).Index;
}

function years(template) {
  return fillTemplate(template, { years: getYearsOfExperience() });
}

function collectText(value, bucket) {
  if (typeof value === "string") bucket.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectText(item, bucket));
  else if (value && typeof value === "object") {
    Object.values(value).forEach((item) => collectText(item, bucket));
  }
}

async function chineseFont(messages) {
  const source = join(FONT_DIR, "NotoSansSC-Regular.otf");
  const subsetPath = join(FONT_DIR, "NotoSansSC-subset.ttf");
  await download(FONTS.sc, source);
  const chars = [];
  collectText(messages, chars);
  collectText(siteConfig, chars);
  const unique = Array.from(new Set(chars.join("").split(""))).join("");
  const subset = await subsetFont(readFileSync(source), unique, {
    targetFormat: "truetype",
  });
  writeFileSync(subsetPath, subset);
  return subsetPath;
}

const styles = StyleSheet.create({
  page: {
    paddingTop: 28,
    paddingBottom: 24,
    paddingHorizontal: 36,
    fontSize: 9.5,
    color: "#1c1917",
  },
  name: {
    fontSize: 22,
    fontWeight: 700,
    letterSpacing: 0.2,
    lineHeight: 1.15,
  },
  role: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 1.2,
    color: "#0f766e",
  },
  contact: {
    marginTop: 8,
    fontSize: 9,
    lineHeight: 1.3,
    color: "#44403c",
  },
  columns: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 12,
    gap: 16,
  },
  left: {
    width: "58%",
  },
  right: {
    width: "42%",
  },
  section: {
    marginTop: 8,
  },
  sectionFirst: {
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: 0.7,
    textTransform: "uppercase",
    color: "#0f766e",
    paddingBottom: 2,
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#0f766e",
  },
  summary: {
    fontSize: 9.5,
    lineHeight: 1.38,
  },
  entry: {
    marginBottom: 6,
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  entryTitle: {
    flex: 1,
    fontSize: 10,
    fontWeight: 700,
    lineHeight: 1.25,
  },
  stackedTitle: {
    fontSize: 10,
    fontWeight: 700,
    lineHeight: 1.25,
  },
  period: {
    fontSize: 8.5,
    lineHeight: 1.25,
    color: "#57534e",
    textAlign: "right",
  },
  entryMeta: {
    marginTop: 1,
    fontSize: 9.5,
    lineHeight: 1.3,
    color: "#44403c",
  },
  body: {
    marginTop: 2,
    fontSize: 9.5,
    lineHeight: 1.35,
  },
  bullet: {
    flexDirection: "row",
    marginTop: 1,
    paddingLeft: 2,
  },
  bulletMark: {
    width: 10,
    fontSize: 9.5,
  },
  bulletText: {
    flex: 1,
    fontSize: 9.5,
    lineHeight: 1.3,
  },
  cert: {
    marginBottom: 1,
    fontSize: 9.5,
    lineHeight: 1.3,
  },
});

function Section({ title, children, first = false }) {
  return h(
    View,
    { style: first ? styles.sectionFirst : styles.section },
    h(Text, { style: styles.sectionTitle }, title),
    children,
  );
}

function Bullet({ text }) {
  return h(
    View,
    { style: styles.bullet },
    h(Text, { style: styles.bulletMark }, "•"),
    h(Text, { style: styles.bulletText }, text),
  );
}

function CvDocument({ messages, locale, fontFamily }) {
  const contact = [
    siteConfig.email,
    siteConfig.phoneDisplay,
    "dwrp.github.io",
    "linkedin.com/in/douglas-pardim",
    "github.com/dwrp",
  ].join("   ·   ");

  return h(
    Document,
    {
      title: `${siteConfig.name} — ${messages.hero.title}`,
      author: siteConfig.name,
      subject: messages.cv.summaryTitle,
      language: locale,
    },
    h(
      Page,
      { size: "A4", style: [styles.page, { fontFamily }] },
      h(Text, { style: styles.name }, siteConfig.name),
      h(Text, { style: styles.role }, messages.hero.title),
      h(Text, { style: styles.contact }, contact),
      h(
        View,
        { style: styles.columns },
        h(
          View,
          { style: styles.left },
          h(
            Section,
            { title: messages.cv.experienceTitle, first: true },
            JOB_IDS.map((jobId) => {
              const job = messages.experience.jobs[jobId];
              return h(
                View,
                { key: jobId, style: styles.entry, wrap: false },
                h(
                  View,
                  { style: styles.entryHeader },
                  h(Text, { style: styles.entryTitle }, job.position),
                  h(Text, { style: styles.period }, job.period),
                ),
                h(Text, { style: styles.entryMeta }, job.company),
                h(Text, { style: styles.body }, job.description),
                job.achievements.map((item) => h(Bullet, { key: item, text: item })),
              );
            }),
          ),
        ),
        h(
          View,
          { style: styles.right },
          h(
            Section,
            { title: messages.cv.summaryTitle, first: true },
            h(Text, { style: styles.summary }, years(messages.cv.summary)),
          ),
          h(
            Section,
            { title: messages.cv.educationTitle },
            DEGREE_IDS.map((degreeId) => {
              const degree = messages.education.degrees[degreeId];
              return h(
                View,
                { key: degreeId, style: styles.entry, wrap: false },
                h(Text, { style: styles.stackedTitle }, degree.title),
                h(Text, { style: [styles.period, { textAlign: "left" }] }, degree.period),
                h(Text, { style: styles.entryMeta }, degree.institution),
                h(Text, { style: styles.body }, degree.description),
              );
            }),
          ),
          h(
            Section,
            { title: messages.cv.certificationsTitle },
            CERT_IDS.map((certId) => {
              const cert = messages.education.certifications[certId];
              const issuer = cert.issuer ? ` — ${cert.issuer}` : "";
              const period = cert.period ? `  ·  ${cert.period}` : "";
              return h(
                Text,
                { key: certId, style: styles.cert },
                `${cert.name}${issuer}${period}`,
              );
            }),
          ),
        ),
      ),
    ),
  );
}

async function writePdf(locale) {
  const messages = loadMessages(locale);
  const useChinese = locale === "zh-CN";
  const fontFamily = useChinese ? "Noto Sans SC" : "Noto Sans";

  if (useChinese) {
    const subsetPath = await chineseFont(messages);
    Font.register({
      family: fontFamily,
      fonts: [
        { src: subsetPath, fontWeight: 400 },
        { src: subsetPath, fontWeight: 700 },
      ],
    });
  }

  const filePath = join(OUT_DIR, cvFileName(locale));
  await renderToFile(
    h(CvDocument, { messages, locale, fontFamily }),
    filePath,
  );
  console.log(`Wrote ${filePath}`);
}

mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(FONT_DIR, { recursive: true });

const regularPath = join(FONT_DIR, "NotoSans-Regular.ttf");
const boldPath = join(FONT_DIR, "NotoSans-Bold.ttf");
await download(FONTS.regular, regularPath);
await download(FONTS.bold, boldPath);

Font.register({
  family: "Noto Sans",
  fonts: [
    { src: regularPath, fontWeight: 400 },
    { src: boldPath, fontWeight: 700 },
  ],
});

for (const locale of LOCALES) {
  await writePdf(locale);
}
