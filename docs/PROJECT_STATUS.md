# Project Status

Last updated: 2026-12-28

Latest feature branch commit: `0d9388daffd984831476195a4692d284457ff53e`

## Current phase

Phase 2 — Independent bilingual static implementation baseline committed; execution and visual verification pending.

## Completed

- Confirmed the target private repository and audited the existing `/mahdi-taromi` route, template, contact partial, SEO metadata and project seed data.
- Identified the Flask/database coupling that prevents the current page from being independently static.
- Identified the empty server-rendered H1/typewriter dependency and the unnecessary birth-year disclosure in the old template.
- Confirmed local profile imagery, project logos, DBR1 model and model-viewer runtime exist in the repository.
- Created isolated branch `feat/mahdi-personal-static-2026-12`.
- Added an independent bilingual static website baseline in `personal-site/`.
- Added responsive CSS, progressive-enhancement JavaScript, local assets, a locally bundled Persian font and an on-demand 3D viewer.
- Added dependency-free Node build and static-check scripts.
- Added audit, plan, architecture, design-system, status, test and deployment documentation.
- Added visible keyboard focus styling and rooted local asset URLs at the preserved profile path.

## Remaining

- Execute `npm test` with Node.js 20 or newer.
- Fix any build or static-check failures.
- Verify current production canonical/hreflang behavior and exact static hosting path.
- Confirm current published project details and public contact destination.
- Confirm the 3D model permission covers redistribution in this separate static artifact.
- Run browser review at 360px, 390px, 768px, 1280px and 1440px.
- Test keyboard navigation, reduced motion, model loading/failure, mobile performance and horizontal overflow.
- Measure Lighthouse and accessibility results; report actual results only.
- Prepare deployment without modifying the existing application or production routing.

## Decisions

- Do not modify the existing Flask route or production service.
- Use plain HTML, CSS and vanilla JavaScript; Node is build-only.
- No paid services or third-party runtime calls.
- Keep the existing public profile path as the intended deployment target.
- Omit birth date, phone and home address from the new page.
- Load the 3D viewer and model only after explicit user activation.
- Keep English and Persian outputs independently deployable.

## Known limitations

- The live page could not be fetched by the available browser tool, so live visual comparison is incomplete.
- The Node build and static-check scripts have not been executed in this environment.
- Production database values and live project publication states remain unverified.
- No Lighthouse, real-device or browser accessibility result is claimed.

## Exact next steps

1. Run `npm test` from `personal-site/` in a Node 20+ environment.
2. Fix any failures and update `TEST_REPORT.md`.
3. Preview both language outputs in a browser and complete the responsive/accessibility review.
4. Verify canonical tags and asset routing on the intended domains.
5. Request explicit approval before production deployment or routing changes.
