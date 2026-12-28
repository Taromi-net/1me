# Audit Report — Mahdi Taromi Personal Website

Date: 2026-12-28  
Repository: `Taromi-net/Sentinelweb`  
Audited ref: `main` at `d1f132f51aa16c1df2393cc5bdf48bb45e7fa17a`

## Scope and evidence

The audit used the authenticated GitHub repository connection to inspect repository metadata, the main-branch tree, source files, route registration, selected tests, assets and project seed data. The public URL `https://sentinelweb.xyz/mahdi-taromi` could not be retrieved by the available browser fetch in this session. Therefore no claim is made that a live desktop/mobile visual inspection was completed. The production database, live deployment configuration and browser performance metrics were not accessible.

## Verified current implementation

- The repository is private, the default branch is `main`, and the application is a Flask codebase.
- `/mahdi-taromi` is registered in `app/__init__.py` and renders `app/templates/developer.html`.
- The page reads published `Project` rows from the application database. This means the existing page depends on the Flask runtime and database for project content.
- Personal contact data is passed only to this page from `app/contacts.py`; the contact partial explicitly distinguishes personal channels from SentinelWeb company channels.
- The current page has About, Skills, Projects and Contact sections. It uses a database-driven project-card macro.
- The current page includes a Person JSON-LD block, description metadata, Open Graph and Twitter metadata. Canonical metadata is inherited from `base.html`.
- The current page uses a JavaScript typewriter heading. Its server-rendered H1 text is empty; if JavaScript does not run, the visible name may be missing.
- The typewriter script repeatedly animates and links one letter to an old GitHub Pages URL. It does not check reduced-motion preference.
- The page's CSS is embedded in the template, and its visual layout relies on the existing SentinelWeb base styles and Tailwind utilities.
- The current page includes a birth-year statement. The new public portfolio should not repeat age or birth-date information.
- The repository contains optimized WebP profile images and project logos.
- A local 1958 Aston Martin DBR1 GLB exists at approximately 9.86 MB. The repository also contains a local model-viewer runtime of approximately 1.07 MB. The existing 3D showcase template credits OUTPISTON and states that permission was obtained.
- The company homepage imports and invokes the 3D vehicle showcase macro. That implementation is separate from the personal profile route.
- Seed project records exist for SentinelWeb, Nogiti/Novingity and Paradigmshift. Seed data is not proof of the current live database values or current project status.

## Main gaps and risks

| Priority | Finding | Risk / opportunity |
|---|---|---|
| P0 | Current personal page is coupled to Flask and a database | It cannot satisfy the independent-static requirement as-is |
| P1 | H1 depends on JavaScript typewriter rendering | Empty or delayed identity heading without JS |
| P1 | Existing page contains a birth-year statement | Unnecessary public personal information; omit from replacement |
| P1 | Project content is sourced from mutable database rows | Static case studies need an explicitly reviewed content snapshot |
| P1 | Existing contact band includes company order/support actions | Personal lead-generation actions should not route visitors into unrelated company flows |
| P1 | Existing model and viewer are large | Defer loading until explicit interaction; never preload the GLB |
| P2 | CSS is embedded and coupled to the parent application | Separate tokens, styles and components into the independent project |
| P2 | Current skills copy emphasizes IT/network security | Rebalance around the supplied web, product, UI/UX, motion, 3D and mobile capabilities without inventing credentials |
| P2 | No visual/browser evidence was available in this audit | Complete screenshot-based desktop/mobile review before production approval |

## Proposed direction

Create a standalone bilingual static site in `personal-site/`, with plain HTML, CSS and small vanilla JavaScript. No Flask imports, database, API calls, authentication, Redis, PostgreSQL, paid service or frontend framework are required. Keep the existing `/mahdi-taromi` URL mapping as the intended target, but do not change production routing in this work.

The visual direction uses deep forest/charcoal surfaces, SentinelWeb-associated green, a restrained red accent, editorial typography, asymmetric layouts and a carefully controlled 3D object. Motion is progressive enhancement and respects reduced-motion settings. The vehicle model is loaded only after an explicit user action.

## Unknowns requiring later verification

- Whether the live .xyz and .ir profile routes currently share the same content and canonical strategy.
- Actual published project rows and owner-edited descriptions in the production database.
- Whether every project link and logo is still current.
- The final approved public contact channel.
- Whether the OUTPISTON permission covers redistribution of the GLB in this independent static artifact and whether a separate license notice is required.
- Live desktop/mobile rendering, Core Web Vitals, Lighthouse, accessibility audit and real-device 3D performance.
- Exact static hosting path and Nginx routing for the final URL.

## Audit conclusion

The existing profile is a useful content and asset source, but it is not a suitable independent static architecture. A parallel static product is the lowest-risk path. No existing production files or application routes were changed by this audit.
