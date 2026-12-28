import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, "..", "dist");
const pages = [
  { file: "index.html", prefix: "", canonical: "https://sentinelweb.xyz/mahdi-taromi", lang: 'lang="en"' },
  { file: "fa/index.html", prefix: "fa", canonical: "https://sentinelweb.ir/mahdi-taromi", lang: 'lang="fa"' }
];
const failures = [];
for (const page of pages) {
  const file = join(dist, page.file);
  let html = "";
  try { html = await readFile(file, "utf8"); } catch { failures.push("Missing page: " + page.file); continue; }
  if (!html.includes("<title>")) failures.push(page.file + ": missing title");
  if (!html.includes('rel="canonical" href="' + page.canonical + '"')) failures.push(page.file + ": canonical mismatch");
  if (!html.includes(page.lang)) failures.push(page.file + ": language declaration mismatch");
  if (!html.includes('name="description"')) failures.push(page.file + ": missing meta description");
  if (html.includes("{{") || html.includes("{%")) failures.push(page.file + ": unresolved template syntax");
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  for (const match of html.matchAll(/href="#([^"]+)"/g)) {
    if (!ids.has(match[1])) failures.push(page.file + ": missing anchor target #" + match[1]);
  }
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const target = match[1];
    if (/^(https?:|mailto:|tel:|#|data:)/i.test(target)) continue;
    if (target.startsWith("/mahdi-taromi/")) {
      const local = join(dist, page.prefix, target.slice("/mahdi-taromi/".length));
      try { await access(local); } catch { failures.push(page.file + ": missing local reference " + target); }
      continue;
    }
    if (target.startsWith("/")) continue;
    const clean = target.split("#")[0].split("?")[0];
    if (!clean) continue;
    try { await access(join(dist, page.prefix, clean)); } catch { failures.push(page.file + ": missing local reference " + target); }
  }
  for (const asset of ["site.css", "site.js", "assets/aston-martin-dbr1.glb", "assets/model-viewer.min.js", "assets/estedad-arabic.woff2"]) {
    try { await access(join(dist, page.prefix, asset)); } catch { failures.push(page.file + ": missing required asset " + asset); }
  }
}
if (failures.length) { console.error(failures.join("\n")); process.exitCode = 1; }
else console.log("Static checks passed for both language pages, local references, anchors and bundled assets.");
