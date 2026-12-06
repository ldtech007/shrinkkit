# ShrinkKit Content Site (`shrinkkit.ldtiger.com`)

Standalone Astro static content site for **ShrinkKit — Video & Photo Compressor** (iOS), modeled on the multi-language SEO architecture of `snapid-site`.

## Architecture

- **Framework**: Astro 4 + `@astrojs/sitemap` (zero client framework bloat, static HTML output)
- **Languages (9)**: `en` (`/`), `ja`, `ko`, `es`, `de`, `fr`, `pt-br`, `zh-tw`, `zh-cn` with full `hreflang` alternates, `canonical` links, and `og:locale` metadata
- **SEO Guides (15 × 9 locales = 135 guide pages + 9 homepages = 144 static pages)**:
  - Structured `SoftwareApplication`, `HowTo`, and `FAQPage` JSON-LD on every page
  - Interactive 4-step workflow preview & category filter on homepage
  - Auto light/dark theme (`prefers-color-scheme` + `<meta name="color-scheme" content="light dark">`)
- **Privacy & Deployment**: Static output (`dist/`) ready for Cloudflare Pages with security/caching `_headers` and `robots.txt`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Cloudflare Pages Settings

- **Framework preset**: Astro
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node version**: `20` (set `NODE_VERSION=20` in Environment Variables if needed)
- **Custom domain**: `shrinkkit.ldtiger.com`
