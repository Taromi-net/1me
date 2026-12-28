# Architecture

## Production model

The website is a static artifact. Node.js is used only for the build/check scripts. Production hosting serves files; it does not run Node, Flask, a database, Redis, a worker, or an API.

## Structure

- `src/index.html` — English page.
- `src/fa/index.html` — Persian page.
- `src/site.css` — shared responsive design system.
- `src/site.js` — progressive-enhancement interactions.
- `src/assets/` — copied local images and optional 3D assets.
- `scripts/build.mjs` — dependency-free copy build.
- `scripts/check.mjs` — metadata and local-asset checks.
- `dist/` — generated deployable output; never hand-edit.

## Runtime constraints

- No server-side rendering.
- No application API requests.
- No database or authentication.
- No external font, animation, analytics or UI framework dependency.
- The 3D viewer and model are loaded only after explicit visitor activation.
- The page remains readable if JavaScript is disabled; JavaScript is limited to navigation, reveal effects and optional 3D activation.

## URL mapping

The intended canonical pair is:
- English: `https://sentinelweb.xyz/mahdi-taromi`
- Persian: `https://sentinelweb.ir/mahdi-taromi`

This mapping must be checked against current production canonical tags and hosting before deployment. No DNS or routing changes are part of this repository task.
