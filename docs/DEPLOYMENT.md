# Deployment Guide

## Output

Run `npm run build` from `personal-site/`. The generated `dist/` directory is the complete static site. It can be hosted by ordinary static hosting or Nginx; no Node process is required in production.

## Intended URL mapping

The current intended mapping is:
- Deploy the contents of `dist/` to the English profile path on `sentinelweb.xyz`.
- Deploy the contents of `dist/fa/` to the Persian profile path on `sentinelweb.ir`.
- Both output folders contain their own CSS, JavaScript and assets, so neither language page depends on the other host.

This mapping is provisional until the existing live canonical tags, current language routes and hosting configuration are checked. All local asset URLs are rooted at `/mahdi-taromi/`, while canonical URLs preserve the existing no-trailing-slash profile route. Confirm that the server maps this path and its asset subpaths to the static release directory. Do not deploy the same page to both domains with conflicting canonical metadata.

## Safe deployment sequence

1. Confirm the target domain and exact path.
2. Inspect the current Nginx/server routing and the existing page's rollback path.
3. Back up the existing profile route/assets and record current checksums.
4. Upload the static output to a separate release directory.
5. Test the static release through a temporary, non-public preview location.
6. Verify status codes, canonical tags, language alternates, asset paths, caching and mobile rendering.
7. Obtain explicit production-deployment approval.
8. Switch only the personal-profile path; do not change the SentinelWeb homepage or unrelated services.
9. Keep a tested rollback to the previous Flask route.
10. Verify the final public URL and search-engine directives.

## Not authorized by this project branch

- Production deployment.
- DNS changes.
- Changing the root homepage.
- Removing the Flask route.
- Restarting or modifying unrelated production services.
- Publishing private repository content.

These actions require explicit approval.
