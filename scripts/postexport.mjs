import { readFileSync } from "node:fs";
import { join } from "node:path";

const indexPath = join(process.cwd(), "out", "index.html");
const html = readFileSync(indexPath, "utf8");

if (!html.includes("data-locale-panel")) {
  throw new Error("out/index.html is missing the locale panels");
}

if (html.includes('location.replace("/"+pick')) {
  throw new Error("out/index.html still redirects to a locale prefix");
}

console.log("Root page serves the portfolio without a locale prefix");
