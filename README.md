# Dolan SEO Suite starter

A minimal Astro site pre-wired to the Dolan SEO Suite (`@iandolan/astro-*`): WordPress SEO plugin functionality (Yoast, Rank Math, Schema Pro, redirect managers) rebuilt for static Astro sites.

Every page here ships correct meta tags, canonicals, Open Graph and Twitter cards, one connected JSON-LD `@graph`, robots.txt with an explicit AI-crawler policy, and llms.txt. Out of the box.

## Quickstart

```bash
npm install
npm run dev
```

Then edit `src/config.js` with your business name, domain, tagline and email. That one file feeds the meta, the schema, robots.txt and llms.txt.

```bash
npm run build
```

Output lands in `dist/`, ready for any static host (nginx, Cloudflare Pages, Netlify).

## What's wired where

| Concern | Package | Where |
|---|---|---|
| Meta, canonicals, OG, JSON-LD injection | `@iandolan/astro-seo` | `src/layouts/Base.astro` |
| Connected schema `@graph` | `@iandolan/astro-schema` | `src/layouts/Base.astro` |
| GTM / GA4 / CallRail | `@iandolan/astro-analytics` | `src/layouts/Base.astro` (set `gtmId` in config) |
| robots.txt, llms.txt | `@iandolan/astro-sitemap` | `scripts/postbuild.mjs` |
| Content scoring CLI | `@iandolan/astro-analyze` | `npm run analyze` |
| Lead form | `@iandolan/astro-forms` | `src/pages/contact.astro` |

Also on npm, not wired here: `@iandolan/astro-redirects` (redirect table compiled to nginx / Cloudflare / htaccess, essential for WordPress migrations), `@iandolan/astro-a11y` (markup-level accessibility audit), `@iandolan/astro-compliance` (law firm ad-copy triage).

## The contact form

`<LeadForm />` POSTs to a relative `/api/lead` with honeypot and time-gate spam protection. The backend is included: **lead-relay**, a small Flask service in [`lead-relay/`](lead-relay/) that stores every lead in sqlite first, then fans out to a GoHighLevel webhook, Google Sheet, email, or any JSON webhook.

```bash
cd lead-relay
cp config.example.json config.json   # edit destinations
echo "ADMIN_KEY=$(openssl rand -hex 24)" > .env
docker compose up -d --build
```

With that running, the form works in `npm run dev` out of the box (the Astro dev server proxies `/api` to it). For production, one proxy line in your web server does the same; see [`lead-relay/README.md`](lead-relay/README.md).

## Grading your content

```bash
npm run analyze
```

Scores each page 0 to 100 across keyword, structure, readability, links, media and voice checks (the voice group flags AI-tell writing patterns). Use `--min 70` in CI to block builds on weak pages.

## Don't want to run any of this yourself?

Hosted setups are available: the form backend, the site hosting, or both. Fill out [HOSTING-INTAKE.md](HOSTING-INTAKE.md) and send it over.
