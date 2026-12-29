# Shivam Swastik Ray — Portfolio

Blue & white glassmorphic portfolio website built with React, TypeScript, and Vite.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Project Links & Certificates

- GitHub repositories for **Jarvis 3.0**, **ADTCN**, and **AegisAI** are linked in [`src/data/portfolio.ts`](src/data/portfolio.ts). Missing links (such as `Math AI Engine` repo URL and live demo links) are marked `TODO`.
- Tech & hackathon certificates are rendered as inline preview images in [`public/certificates/`](public/certificates/) so visitors can inspect them inside the portfolio without downloading PDFs.
- Only the Resume download button downloads [`public/Shivam_Swastik_Ray_Resume.pdf`](public/Shivam_Swastik_Ray_Resume.pdf) (phone number omitted).

## Deployment

### Vercel
1. Push this repository to GitHub (or import the folder via `vercel`).
2. Framework preset: **Vite** (`npm run build`, output directory `dist`).

### GitHub Pages
`vite.config.ts` sets `base: './'` so static assets resolve cleanly on project subpaths (`https://<user>.github.io/<repo>/`).
1. Run `npm run build` and publish `dist/` using GitHub Pages.
