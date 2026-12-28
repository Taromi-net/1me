import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const source = join(root, "..", "src");
const output = join(root, "..", "dist");
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
await writeFile(join(output, "robots.txt"), "User-agent: *\nAllow: /1me/\nSitemap: https://taromi-net.github.io/1me/sitemap.xml\n");
await writeFile(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n  <url><loc>https://taromi-net.github.io/1me/</loc><xhtml:link rel="alternate" hreflang="en" href="https://taromi-net.github.io/1me/"/><xhtml:link rel="alternate" hreflang="fa" href="https://taromi-net.github.io/1me/fa/"/><priority>1.0</priority></url>\n  <url><loc>https://taromi-net.github.io/1me/fa/</loc><xhtml:link rel="alternate" hreflang="en" href="https://taromi-net.github.io/1me/"/><xhtml:link rel="alternate" hreflang="fa" href="https://taromi-net.github.io/1me/fa/"/><priority>0.8</priority></url>\n</urlset>\n`);
// GitHub Pages serves this repository site below /1me/. Relative links in both pages keep that path intact.
console.log(`Built static website to ${output}`);
