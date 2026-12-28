# Test Report

Date: 2026-12-28

## Source audit checks

| Check | Result | Evidence |
|---|---|---|
| Existing profile route identified | Pass | `app/__init__.py` registers `/mahdi-taromi` |
| Existing template identified | Pass | `app/templates/developer.html` |
| Current project content source identified | Pass | Published `Project` database query |
| Existing SEO metadata inspected | Pass | Title, description, OG, Twitter, Person JSON-LD and inherited canonical |
| Existing 3D asset identified | Pass | GLB and local model-viewer runtime in repository tree |
| Live visual inspection | Not run | Browser fetch unavailable |
| Production DB content verification | Not run | No production DB access |
| Node build | Not run | No shell/runtime execution available in this step |
| Browser/device testing | Not run | No browser automation session available |
| Lighthouse / Core Web Vitals | Not run | No live measurement |

## Current source implementation

- Bilingual English and Persian HTML pages have been committed on the feature branch.
- Shared responsive CSS and progressive-enhancement JavaScript are included.
- The 3D model and model-viewer runtime are bundled locally and loaded only after explicit activation.
- The build script creates self-contained English and Persian output directories.
- The static checker validates page metadata, language declarations and local references, including the bundled 3D assets and Persian font.

These checks are authored but have not yet been executed.

## Required execution after source commit

Run:

```bash
cd personal-site
npm test
```

Then verify the site in a real browser at 360px, 390px, 768px, 1280px and 1440px. Check keyboard-only navigation, reduced-motion emulation, image loading, language links, external destinations, model activation, model failure fallback, console errors and horizontal overflow.

No Lighthouse score or accessibility pass is claimed in this report.
