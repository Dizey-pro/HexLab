# Chicco Mapika — Portfolio

A static React, TypeScript, and Tailwind CSS portfolio built with Vite and configured out of the box for **GitHub Pages** deployment.

## Features

- Zero runtime backend or API key requirements — compiles to a pure static bundle in `dist/`.
- Relative `base: './'` Vite configuration so assets resolve cleanly on both `https://<username>.github.io/` and `https://<username>.github.io/<repo-name>/`.
- Centralized portfolio data in `src/data/portfolio.ts` for quick edits to projects, metrics, skills, education, and contact links.
- Automated GitHub Actions deployment workflow in `.github/workflows/deploy.yml`.

## Local Development

```bash
npm install
npm run dev
```

Build the production bundle:

```bash
npm run build
```

## Deploy to GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. Open your GitHub repository **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Every push to `main` automatically runs `.github/workflows/deploy.yml` and publishes `dist/` to GitHub Pages.

## Customizing Content

Edit `src/data/portfolio.ts` to update:
- `PROFILE`: name, bio, portrait path, email (`chiccomapika@gmail.com`), and GitHub URL.
- `METRICS`: hero performance/experience highlights.
- `PROJECTS`: case studies, deliverables, tech stacks, and repository links.
- `EDUCATION`, `SKILLS`, `PROCESS_STEPS`, and `MANIFESTO`.
