# Architecture

The product is a static website with no server runtime, database, authentication, build-time API or third-party JavaScript dependency.

- `src/index.html`: English page.
- `src/fa/index.html`: Persian page.
- `src/site.css`: shared responsive design system.
- `src/site.js`: accessible mobile navigation and optional scroll reveal behavior.
- `src/assets/*.svg`: local vector artwork.
- `scripts/build.mjs`: copies `src/` into `dist/` and writes `robots.txt` and `sitemap.xml`.
- `scripts/check.mjs`: validates page metadata, anchors and local asset references.
- `.github/workflows/pages.yml`: GitHub Pages build and deployment.

All resource references are relative so GitHub Pages project subpath `/1me/` is preserved.
