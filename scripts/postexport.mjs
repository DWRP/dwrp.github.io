import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { rootRedirectHtml } from "../src/lib/localeRedirect.ts";

writeFileSync(join(process.cwd(), "out", "index.html"), rootRedirectHtml());
console.log("Wrote locale-aware root redirect to out/index.html");
