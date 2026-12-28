import { access, readFile, readdir } from "node:fs/promises";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = dirname(fileURLToPath(import.meta.url));
const dist = resolve(root, "..", "dist");
const pages = [
  { file: "index.html", lang: 'lang="en"', canonical: "https://taromi-net.github.io/1me/" },
  { file: "fa/index.html", lang: 'lang="fa"', canonical: "https://taromi-net.github.io/1me/fa/" }
];
const failures = [];
for (const page of pages) {
  const full = join(dist, page.file);
  let html;
  try { html = await readFile(full, "utf8"); } catch { failures.push(`Missing page: ${page.file}`); continue; }
  for (const [label, needle] of [["title", "<title>"],["description", 'name="description"'],["canonical", `rel="canonical" href="${page.canonical}"`],["language", page.lang]]) {
    if (!html.includes(needle)) failures.push(`${page.file}: missing or incorrect ${label}`);
  }
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.has(m[1])) failures.push(`${page.file}: missing anchor #${m[1]}`);
  const prefix = page.file.startsWith("fa/") ? "fa/" : "";
  for (const m of html.matchAll(/(?:src|href)="(\.{1,2}\/[^"#?]+)"/g)) {
    const target = resolve(dist, prefix, m[1]);
    try { await access(target); } catch { failures.push(`${page.file}: missing local file ${m[1]}`); }
  }
}
for (const file of ["robots.txt", "sitemap.xml", "site.css", "site.js", "assets/mark.svg", "assets/hero-field.svg", "assets/social-card.svg", "assets/project-sentinelweb.svg", "assets/project-paradigmshift.svg", "assets/project-novingity.svg"]) {
  try { await access(join(dist, file)); } catch { failures.push(`Missing build asset: ${file}`); }
}
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("PASS: both language pages, metadata, local references, navigation anchors, assets, robots.txt and sitemap.xml.");
