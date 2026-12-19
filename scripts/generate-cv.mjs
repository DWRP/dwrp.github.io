import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import React from "react";
import {
  Document,
  Font,
  Link,
  Page,
  Path,
  StyleSheet,
  Svg,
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
const DARK_BLUE = "#1e3a8a";
const LIGHT_BLUE = "#3b82f6";
const BLACK = "#111827";
const DOT = "#d1d5db";

const FONTS = {
  regular:
    "https://github.com/googlefonts/noto-fonts/raw/main/hinted/ttf/NotoSans/NotoSans-Regular.ttf",
  bold: "https://github.com/googlefonts/noto-fonts/raw/main/hinted/ttf/NotoSans/NotoSans-Bold.ttf",
  sc: "https://github.com/googlefonts/noto-cjk/raw/main/Sans/SubsetOTF/SC/NotoSansSC-Regular.otf",
};

const ICONS = {
  mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm8 7 8-5H4l8 5zm0 2.2L4 8.3V18h16V8.3l-8 4.9z",
  phone:
    "M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.4 21 3 13.6 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z",
  link: "M10.6 13.4a4 4 0 0 1 0-5.6l2.1-2.1a4 4 0 1 1 5.6 5.6l-1.2 1.2-1.4-1.4 1.2-1.2a2 2 0 1 0-2.8-2.8l-2.1 2.1a2 2 0 0 0 0 2.8l-1.4 1.4zm2.8-2.8a4 4 0 0 1 0 5.6l-2.1 2.1a4 4 0 1 1-5.6-5.6l1.2-1.2 1.4 1.4-1.2 1.2a2 2 0 1 0 2.8 2.8l2.1-2.1a2 2 0 0 0 0-2.8l1.4-1.4z",
  calendar:
    "M7 2h2v2h6V2h2v2h3v18H4V4h3V2zm13 8H6v10h14V10zM6 8h14V6H6v2z",
  linkedin:
    "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  github:
    "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z",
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
    paddingTop: 20,
    paddingBottom: 14,
    paddingHorizontal: 34,
    fontSize: 9.5,
    color: BLACK,
  },
  name: {
    fontSize: 22,
    fontWeight: 700,
    letterSpacing: 0.2,
    lineHeight: 1.15,
    color: DARK_BLUE,
  },
  role: {
    marginTop: 3,
    fontSize: 12,
    lineHeight: 1.2,
    color: LIGHT_BLUE,
  },
  contactRow: {
    marginTop: 8,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 10,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  contactLink: {
    fontSize: 9,
    lineHeight: 1.3,
    color: BLACK,
    textDecoration: "none",
  },
  columns: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 10,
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
    color: DARK_BLUE,
    paddingBottom: 2,
    marginBottom: 5,
    borderBottomWidth: 1.5,
    borderBottomColor: DARK_BLUE,
  },
  summary: {
    fontSize: 9.5,
    lineHeight: 1.38,
    color: BLACK,
  },
  skills: {
    fontSize: 9.5,
    lineHeight: 1.38,
    color: BLACK,
  },
  entry: {
    marginBottom: 4,
    paddingBottom: 3,
  },
  entryDivider: {
    borderBottomWidth: 1,
    borderBottomColor: DOT,
    borderBottomStyle: "dotted",
  },
  entryTitle: {
    fontSize: 10,
    fontWeight: 700,
    lineHeight: 1.25,
    color: DARK_BLUE,
  },
  entryMeta: {
    marginTop: 1,
    fontSize: 9.5,
    lineHeight: 1.3,
    color: LIGHT_BLUE,
  },
  periodRow: {
    marginTop: 2,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  period: {
    fontSize: 8.5,
    lineHeight: 1.25,
    color: BLACK,
  },
  body: {
    marginTop: 1,
    fontSize: 9.5,
    lineHeight: 1.3,
    color: BLACK,
  },
  bullet: {
    flexDirection: "row",
    marginTop: 1,
    paddingLeft: 2,
  },
  bulletMark: {
    width: 10,
    fontSize: 9.5,
    color: BLACK,
  },
  bulletText: {
    flex: 1,
    fontSize: 9.5,
    lineHeight: 1.25,
    color: BLACK,
  },
  socialItem: {
    marginBottom: 4,
    paddingBottom: 3,
  },
  socialHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  socialName: {
    fontSize: 10,
    fontWeight: 700,
    lineHeight: 1.25,
    color: DARK_BLUE,
  },
  socialLink: {
    marginTop: 1,
    marginLeft: 15,
    fontSize: 9,
    lineHeight: 1.3,
    color: BLACK,
    textDecoration: "none",
  },
});

function Icon({ name, size = 9, color = LIGHT_BLUE }) {
  return h(
    Svg,
    { width: size, height: size, viewBox: "0 0 24 24" },
    h(Path, { d: ICONS[name], fill: color }),
  );
}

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

function Period({ value }) {
  if (!value) return null;
  return h(
    View,
    { style: styles.periodRow },
    h(Icon, { name: "calendar", size: 8, color: LIGHT_BLUE }),
    h(Text, { style: styles.period }, value),
  );
}

function ContactLink({ href, icon, label }) {
  return h(
    View,
    { style: styles.contactItem },
    h(Icon, { name: icon, size: 9 }),
    h(Link, { src: href, style: styles.contactLink }, label),
  );
}

function SocialLink({ href, icon, name, label, last = false }) {
  return h(
    View,
    { style: last ? styles.socialItem : [styles.socialItem, styles.entryDivider] },
    h(
      View,
      { style: styles.socialHead },
      h(Icon, { name: icon, size: 10, color: DARK_BLUE }),
      h(Text, { style: styles.socialName }, name),
    ),
    h(Link, { src: href, style: styles.socialLink }, label),
  );
}

function CvDocument({ messages, locale, fontFamily }) {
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
      h(
        View,
        { style: styles.contactRow },
        h(ContactLink, {
          href: `mailto:${siteConfig.email}`,
          icon: "mail",
          label: siteConfig.email,
        }),
        h(ContactLink, {
          href: `tel:${siteConfig.phone}`,
          icon: "phone",
          label: siteConfig.phoneDisplay,
        }),
        h(ContactLink, {
          href: siteConfig.url,
          icon: "link",
          label: "dwrp.github.io",
        }),
      ),
      h(
        View,
        { style: styles.columns },
        h(
          View,
          { style: styles.left },
          h(
            Section,
            { title: messages.cv.experienceTitle, first: true },
            JOB_IDS.map((jobId, index) => {
              const job = messages.experience.jobs[jobId];
              const last = index === JOB_IDS.length - 1;
              return h(
                View,
                {
                  key: jobId,
                  style: last ? styles.entry : [styles.entry, styles.entryDivider],
                  wrap: false,
                },
                h(Text, { style: styles.entryTitle }, job.position),
                h(Text, { style: styles.entryMeta }, job.company),
                h(Period, { value: job.period }),
                h(Text, { style: styles.body }, job.description),
                job.achievements.map((item) => h(Bullet, { key: item, text: item })),
              );
            }),
          ),
          h(
            Section,
            { title: messages.cv.findMeOnlineTitle },
            h(SocialLink, {
              href: siteConfig.links.linkedin,
              icon: "linkedin",
              name: "LinkedIn",
              label: "linkedin.com/in/douglas-pardim",
            }),
            h(SocialLink, {
              href: siteConfig.links.github,
              icon: "github",
              name: "GitHub",
              label: "github.com/dwrp",
              last: true,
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
            { title: messages.cv.skillsTitle },
            h(Text, { style: styles.skills }, messages.cv.skills.join(" · ")),
          ),
          h(
            Section,
            { title: messages.cv.educationTitle },
            DEGREE_IDS.map((degreeId, index) => {
              const degree = messages.education.degrees[degreeId];
              const last = index === DEGREE_IDS.length - 1;
              return h(
                View,
                {
                  key: degreeId,
                  style: last ? styles.entry : [styles.entry, styles.entryDivider],
                  wrap: false,
                },
                h(Text, { style: styles.entryTitle }, degree.title),
                h(Text, { style: styles.entryMeta }, degree.institution),
                h(Period, { value: degree.period }),
                h(Text, { style: styles.body }, degree.description),
              );
            }),
          ),
          h(
            Section,
            { title: messages.cv.certificationsTitle },
            CERT_IDS.map((certId, index) => {
              const cert = messages.education.certifications[certId];
              const last = index === CERT_IDS.length - 1;
              return h(
                View,
                {
                  key: certId,
                  style: last ? styles.entry : [styles.entry, styles.entryDivider],
                  wrap: false,
                },
                h(Text, { style: styles.entryTitle }, cert.name),
                cert.issuer
                  ? h(Text, { style: styles.entryMeta }, cert.issuer)
                  : null,
                h(Period, { value: cert.period }),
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
