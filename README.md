# Mahdi Taromi — Independent Personal Website

This directory is a separate static product inside the Sentinelweb repository. It does not import, call, or require the SentinelWeb Flask application, database, Redis, PostgreSQL, authentication, or API services.

## Requirements

- Node.js 20 or newer
- No npm dependencies and no paid services

## Build and check

```bash
cd personal-site
npm run build
npm run check
```

The build copies the deployable static source from `src/` into `dist/`. The output is ordinary HTML, CSS, JavaScript, JSON, and local assets. It can be served by any static web host or Nginx.

## Languages and URL mapping

- `src/index.html`: English page for the existing international profile URL.
- `src/fa/index.html`: Persian page, built as a self-contained second output in `dist/fa/`.
- Canonical and hreflang values are intentionally documented in `docs/DEPLOYMENT.md`; verify the final host/path mapping before publishing.

## 3D model

The 1958 Aston Martin DBR1 model and the locally bundled model-viewer runtime are loaded only after a visitor explicitly activates the 3D experience. The model is approximately 9.86 MB, so it is never preloaded. Existing repository attribution credits OUTPISTON and states that permission was obtained. Preserve that attribution.

## Privacy

The initial static site intentionally avoids publishing a phone number, home address, birth date, or private contact details. The contact CTA uses a public GitHub profile link until a dedicated professional contact channel is explicitly selected.

## Important

This is a separate product and must be deployed only to the intended personal-profile path. Do not replace the SentinelWeb home page, alter DNS, change production routing, or deploy without explicit approval.
