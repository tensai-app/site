import { execFileSync } from "node:child_process";

/** Source file whose text is the content of each page (locale-less path). Docs articles share one file. */
const sources: Record<string, string> = {
  "/": "src/i18n/pages/home.ts",
  "/download/": "src/i18n/pages/download.ts",
  "/llama-kt/": "src/i18n/pages/llamakt.ts",
  "/changelog/": "src/i18n/pages/changelog.ts",
  "/privacy/": "src/i18n/pages/privacy.ts",
  "/contribute/": "src/i18n/pages/contribute.ts",
  "/legal/": "src/i18n/pages/legal.ts",
};
const DOCS_SOURCE = "src/i18n/pages/docs.ts";

// cwd, not import.meta.url: in the SSR bundle this module lives under dist/ or .prerender/.
const root = process.cwd();
const cache = new Map<string, string>();
const buildDate = new Date().toISOString();

function gitDate(file: string): string {
  let d = cache.get(file);
  if (d === undefined) {
    try {
      d = execFileSync("git", ["log", "-1", "--format=%cI", "--", file], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    } catch {
      d = "";
    }
    cache.set(file, d);
  }
  return d;
}

/** Date of the last commit touching the page's content, or the build date when git has no answer. ISO 8601. */
export function lastmod(path: string): string {
  const key = path.replace(/^\/fr(?=\/)/, "");
  const file = sources[key] ?? (key.startsWith("/docs/") ? DOCS_SOURCE : undefined);
  return (file && gitDate(file)) || buildDate;
}
