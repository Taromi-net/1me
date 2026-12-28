# Deployment

## GitHub Pages

1. Make `Taromi-net/1me` public if the account is using GitHub Free. The published website is public regardless of source-repository visibility on eligible plans.
2. Push the archive contents (the files inside the `1me-site` folder) to the repository root and the `main` branch.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions** as the source.
5. The workflow `.github/workflows/pages.yml` runs `npm test`, uploads `dist/`, and deploys the site.
6. Visit `https://taromi-net.github.io/1me/` and `https://taromi-net.github.io/1me/fa/`.

## Local preview

```bash
npm test
npx --yes serve dist
```

No environment variables or secrets are required. Do not add API keys, personal phone numbers or private information to the public repository.
