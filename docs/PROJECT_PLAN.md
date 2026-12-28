# Project plan

1. Package a standalone static site with English and Persian routes.
2. Use relative local paths so the project works at the GitHub Pages `/1me/` subpath.
3. Include a zero-dependency Node build and validation step.
4. Configure GitHub Actions to build and publish `dist/` on pushes to `main`.
5. After publishing, inspect mobile and desktop layouts, page navigation, assets, metadata and reduced-motion behavior.

The deployment step remains an owner action: make the repository public if using GitHub Free Pages, then set Settings → Pages → Source to GitHub Actions.
