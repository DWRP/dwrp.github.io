import {
  createWriteStream,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import PDFDocument from "pdfkit";
import subsetFont from "subset-font";
import {
  CERT_IDS,
  DEGREE_IDS,
  JOB_IDS,
  cvFileName,
  fillTemplate,
  getYearsOfExperience,
  skillGroups,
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

function drawCv(doc, messages, locale) {
  const contact = [
    messages.contact.location,
    siteConfig.email,
    siteConfig.phoneDisplay,
    "linkedin.com/in/douglas-pardim",
    "github.com/dwrp",
  ].join("  ·  ");

  doc.font("Bold").fontSize(20).text(siteConfig.name);
  doc.moveDown(0.15);
  doc.font("Body").fontSize(12).text(messages.hero.title);
  doc.moveDown(0.35);
  doc.fontSize(9.5).fillColor("#333333").text(contact);
  doc.fillColor("#000000");

  doc.moveDown(0.9);
  doc.font("Bold").fontSize(12).text(messages.cv.summaryTitle);
  doc.moveDown(0.25);
  doc.font("Body").fontSize(10.5).text(years(messages.cv.summary), { lineGap: 2 });

  doc.moveDown(0.9);
  doc.font("Bold").fontSize(12).text(messages.cv.experienceTitle);
  for (const jobId of JOB_IDS) {
    const job = messages.experience.jobs[jobId];
    doc.moveDown(0.45);
    doc.font("Bold").fontSize(11).text(`${job.position} — ${job.company}`);
    doc.font("Body").fontSize(9.5).fillColor("#333333").text(`${job.period}  ·  ${job.location}`);
    doc.fillColor("#000000").fontSize(10.5).text(job.description, { lineGap: 1 });
    for (const item of job.achievements) {
      doc.text(`• ${item}`, { indent: 12, lineGap: 1 });
    }
  }

  doc.moveDown(0.9);
  doc.font("Bold").fontSize(12).text(messages.cv.educationTitle);
  for (const degreeId of DEGREE_IDS) {
    const degree = messages.education.degrees[degreeId];
    doc.moveDown(0.45);
    doc.font("Bold").fontSize(11).text(degree.title);
    doc.font("Body").fontSize(10.5).text(`${degree.institution}  ·  ${degree.period}`);
    doc.text(degree.description, { lineGap: 1 });
  }

  doc.moveDown(0.9);
  doc.font("Bold").fontSize(12).text(messages.cv.skillsTitle);
  for (const [groupId, skills] of Object.entries(skillGroups)) {
    const title = messages.skills[groupId].title;
    doc.moveDown(0.3);
    doc.font("Body").fontSize(10.5).text(`${title}: ${skills.join(", ")}`, { lineGap: 1 });
  }

  doc.moveDown(0.9);
  doc.font("Bold").fontSize(12).text(messages.cv.certificationsTitle);
  for (const certId of CERT_IDS) {
    const cert = messages.education.certifications[certId];
    const line = cert.issuer ? `${cert.name} — ${cert.issuer}` : cert.name;
    doc.moveDown(0.25);
    doc.font("Body").fontSize(10.5).text(line);
  }

  doc.moveDown(1);
  doc.font("Body").fontSize(8).fillColor("#555555").text(`${siteConfig.url}/${locale}/`);
}

async function writePdf(locale, regularPath, boldPath) {
  const messages = loadMessages(locale);
  const useChinese = locale === "zh-CN";
  const bodyFont = useChinese ? await chineseFont(messages) : regularPath;
  const boldFont = useChinese ? bodyFont : boldPath;
  const filePath = join(OUT_DIR, cvFileName(locale));

  await new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margin: 52,
      info: {
        Title: `${siteConfig.name} — ${messages.hero.title}`,
        Author: siteConfig.name,
        Subject: messages.cv.summaryTitle,
      },
    });
    const stream = createWriteStream(filePath);
    doc.pipe(stream);
    doc.registerFont("Body", bodyFont);
    doc.registerFont("Bold", boldFont);
    drawCv(doc, messages, locale);
    doc.end();
    stream.on("finish", resolve);
    stream.on("error", reject);
    doc.on("error", reject);
  });

  console.log(`Wrote ${filePath}`);
}

mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(FONT_DIR, { recursive: true });

const regularPath = join(FONT_DIR, "NotoSans-Regular.ttf");
const boldPath = join(FONT_DIR, "NotoSans-Bold.ttf");
await download(FONTS.regular, regularPath);
await download(FONTS.bold, boldPath);

for (const locale of LOCALES) {
  await writePdf(locale, regularPath, boldPath);
}
