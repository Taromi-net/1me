import { cp, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const source = join(root, "..", "src");
const output = join(root, "..", "dist");
const faOutput = join(output, "fa");

// Start from a clean output path. Copying into a non-existent destination preserves
// src/ contents directly at dist/ rather than nesting another src/ directory.
await rm(output, { recursive: true, force: true });
await cp(source, output, { recursive: true });
// Each language output is independently deployable at /mahdi-taromi on its own host.
await cp(join(source, "site.css"), join(faOutput, "site.css"));
await cp(join(source, "site.js"), join(faOutput, "site.js"));
await cp(join(source, "assets"), join(faOutput, "assets"), { recursive: true });
console.log("English static site: personal-site/dist/");
console.log("Persian static site: personal-site/dist/fa/ (self-contained)");
