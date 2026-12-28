# 1me — Mahdi Taromi

A standalone bilingual static personal website for Mahdi Taromi, prepared for GitHub Pages at:

- English: https://taromi-net.github.io/1me/
- Persian: https://taromi-net.github.io/1me/fa/

## Requirements

- Node.js 20 or newer
- No npm dependencies and no paid runtime services

## Build locally

```bash
npm test
```

The production output is written to `dist/`. It is ordinary HTML, CSS, JavaScript, SVG, `robots.txt`, and `sitemap.xml` and can be deployed to GitHub Pages or any static host.

## GitHub Pages

1. Push this project to the `main` branch of `Taromi-net/1me`.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. The workflow in `.github/workflows/pages.yml` builds and checks the website, then publishes `dist/`.

The repository site is served under `/1me/`; relative asset and navigation paths are used to preserve that prefix.

## Included content

- English and Persian pages
- Responsive navigation and layouts
- Reduced-motion support and keyboard focus styles
- Local SVG visual assets; no remote image dependencies
- Search metadata, Person JSON-LD, alternate-language links, sitemap and robots file
- Automated GitHub Pages deployment workflow

## Content integrity

The portfolio descriptions are intentionally concise and do not contain invented performance metrics, awards, client names or certifications. Project links and descriptions should be reviewed by the owner before public release.

The source repository contained a large Aston Martin model and model-viewer runtime, but those binary files were not present in the `1me` repository at the time this archive was assembled. This portable edition therefore uses an original local vector composition for the visual-engineering section rather than claiming to include that 3D model.

## License and assets

The site source and custom SVG artwork are provided for this personal-brand project. No third-party fonts, JavaScript libraries or remote assets are required.
