# Test report

This file records the static build/check result produced when the archive is packaged. It does not claim a browser-based visual audit or Lighthouse run.

Checks performed by `npm test`:

- English and Persian output pages exist.
- Each page has a title, description, correct canonical URL and language declaration.
- In-page navigation targets exist.
- Relative local image, stylesheet and script references resolve.
- Required local vector assets, `robots.txt` and `sitemap.xml` exist.

Browser testing, screen-reader testing and Lighthouse scoring are deployment follow-ups.
