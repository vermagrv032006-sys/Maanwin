# Maanwin Guide (`https://maanwin.cv/`)

An independent, mobile-first informational website explaining Maanwin search topics, APK safety verification, login security hygiene, mirror domain risks, and common user questions.

> **Editorial Notice:** This website is completely independent and has no official affiliation with `maanwin.game` or any gaming operator. It does not host login forms, registration, APK downloads, or payment services.

## Pages Included

- `/` — Home
- `/guide` — Maanwin Platform Guide (with interactive pre-use safety checklist)
- `/features` — Features & Browser vs APK comparison
- `/faq` — Frequently Asked Questions (searchable accordion + `FAQPage` schema)
- `/about` — About Us & Editorial Standards
- `/contact` — Contact Us (validated client-side editorial inquiry form)
- `/privacy-policy` — Privacy Policy
- `/disclaimer` — Independent Disclaimer

## Built-In SEO Implementation

- Unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, OpenGraph, Twitter Cards, and JSON-LD structured data for every route — updated both dynamically in React (`src/components/SeoHead.tsx`) and statically generated at build time into `dist/<route>/index.html` via `vite.config.ts`.
- Canonical URLs configured to `https://maanwin.cv/`.
- `public/sitemap.xml` listing all 8 canonical pages.
- `public/robots.txt` referencing `https://maanwin.cv/sitemap.xml`.
- Google Search Console `<meta name="google-site-verification" content="" />` slot in `index.html`.
- Clean original SVG graphics (`src/components/Graphics.tsx`, `public/favicon.svg`, `public/og-image.svg`) for fast Core Web Vitals and zero broken external image dependencies.

## Local Development & Build

```bash
npm install
npm run dev
npm run lint
npm run build
```

## GitHub Sync & Vercel Deployment

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects Vite:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. `vercel.json` is preconfigured with SPA rewrites, `cleanUrls: true`, security headers, and cache-control rules for `sitemap.xml`, `robots.txt`, and static assets.
5. Attach your custom domain (`maanwin.cv`) in Vercel project settings.
6. In **Google Search Console**, verify ownership (using the `google-site-verification` meta tag in `index.html` or DNS TXT record) and submit `https://maanwin.cv/sitemap.xml`.
