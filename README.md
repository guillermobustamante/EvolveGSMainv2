# evolvegs-web

The Evolve Global Solutions website. Static site, built with
[Eleventy](https://www.11ty.dev/), deployed to Azure Static Web Apps.
Replaces the Wix site at evolvegs.com.

No server. No database. No forms backend. Files on a CDN — nothing to patch,
nothing that can go down at 2am.

---

## Quick start

```bash
npm install
npm start        # http://localhost:8080 with live reload
```

Edit any file in `src/`, save, watch the browser update. That's the loop.

```bash
npm run build    # production build into dist/
npm run clean    # delete dist/
npm run crawl    # pull content out of the old Wix site (see extract/README.md)
npm run verify -- https://your-app.azurestaticapps.net   # check redirects after deploy
```

**Requires Node 20+.** If `npm start` fails, check `node -v` first.

---

## Where things live

```
src/
├── _data/site.json        ← phone, email, nav, booking URL. ONE source of truth.
├── _includes/
│   ├── base.njk           ← the page shell: <head>, hero, nav, footer, JS
│   ├── nav.njk            ← header nav (reads site.json)
│   ├── footer.njk         ← footer (reads site.json)
│   └── post.njk           ← blog post layout
├── assets/
│   ├── css/brand.css      ← THE DESIGN SYSTEM. Tokens + components.
│   └── img/               ← logo, favicons
├── index.md               ← one file per page
├── what-we-do.md
├── document-management.md
├── plm-integration.md
├── power-bi.md
├── partners.md
├── about.md
├── book.md                ← Microsoft Bookings (replaces the Wix login)
├── blog.njk               ← blog index
├── blog/                  ← posts (one .md each)
└── 404.md

extract/                   ← the Wix crawler. Read extract/README.md.
staticwebapp.config.json   ← redirects + security headers (Azure reads this)
```

### The one rule

**Never hardcode contact details, nav items, or the booking URL in a page.**
They live in `src/_data/site.json` and every template reads from there. Change
the phone number once, it changes on all eleven pages. This is the entire reason
we're using a generator instead of eleven hand-written HTML files.

---

## Writing a page

Front matter drives the hero; markdown (or HTML) below it becomes the body.

```markdown
---
layout: base.njk
title: Power BI
eyebrow: Products
lead: One sentence under the headline.
description: Used for <meta description> and social cards. Write it.
spec:
  - label: Platform
    value: Microsoft Fabric
    note: optional small print
---

<section class="section section--plain">
  <div class="section__body">
    <h2>A heading</h2>
    <p>Body copy.</p>
  </div>
</section>
```

`heroTitle` overrides `title` in the `<h1>` if you want line breaks or a teal
word: `heroTitle: "Book <em>time.</em>"`.

---

## The design system

`src/assets/css/brand.css`. Read the comments at the top before changing
anything — the rules are deliberate.

House style: **ink on white, hard rules, no shadows, no gradients, no rounded
corners.** Teal is the only accent and it's spent on headings, rules, and
interactive states. Cyan is for rare highlights. White space does part of the
branding work (that's from your own brand kit, §6).

Components available: `.shell` `.hero` `.spec` `.section` `.cards` `.split`
`.note` `.button` `.tag` `.posts` `.table-scroll`.

**`.spec` is the signature element** — a hard-ruled grid of real facts. Use it
where a template would reach for a stat card. Keep the entries factual; if it
reads like marketing, it doesn't belong there.

**On `.section` markers:** only number a section when order actually means
something. If it's not a sequence, use `.section--plain` and skip the number.
Decorative numbering is the thing we're specifically avoiding.

### Fonts — needs your attention

Sansation is the brand face but **is not web-safe**. Right now every page falls
back to Segoe UI (defensible for a Microsoft consultancy, but it isn't your
brand). To fix: drop the `.woff2` files into `src/assets/fonts/`, uncomment the
`@font-face` block at the top of `brand.css`, **and confirm the licence permits
web embedding** — that's a separate grant from desktop use.

---

## Content migration

The old site's copy comes across via `npm run crawl` → `extract/output/content/`.
Port it into `src/` page by page. Decision on record: **port copy as-is**, minus
the cut list below.

### Cut list

These are Wix template leftovers, not your writing:

| Cut | Why |
|---|---|
| "Founded in 2000 … forefront of the industry" | Wix boilerplate; contradicts the ©2020 footer |
| Churchill quote / "Movers And Shakers" | Filler |
| "Modern Desk" / "Modern Digital Watch" | **Wix stock-photo titles that leaked onto the live page as visible text** |
| Log In / "Free members" gate | Replaced by `/book/` |
| Wix cookie banner + analytics | No forms, no tracking — likely no banner needed |

### Keep verbatim

- The boutique-consulting paragraph (already in `index.md` front matter as `lead`)
- The SharePoint / Modern Workplace section
- The Business Intelligence section
- All four blog posts

### Known duplicate content

The old nav points **About us**, **Our Services** and **Partners** at the
homepage, but `/about-us` and `/partners` also exist as standalone pages. That's
the same material in two places splitting your search equity. The crawl will
confirm. Collapse each topic to one home.

---

## Deploying

1. Push this repo to GitHub.
2. Azure Portal → **Create a resource** → **Static Web App**.
3. Plan: **Free**. Source: **GitHub** → pick this repo, branch `main`.
4. Build presets: **Custom** — app location `dist`, output location *(blank)*.
5. Azure writes a deployment token into your repo secrets and the workflow in
   `.github/workflows/azure-swa.yml` takes over from there.
6. Push to `main` → live. Open a PR → its own preview URL.

### Cutover runbook

Do these in order. The order is the whole point.

1. Deploy to the default `*.azurestaticapps.net` URL and click every page.
2. **Verify every redirect** while still on the Azure URL — there's a script:
   ```bash
   npm run verify -- https://<your-app>.azurestaticapps.net
   ```
   It reads `staticwebapp.config.json`, checks each old Wix URL returns a real
   301 to the right place, confirms every page returns 200, and exits non-zero
   if anything is off. Broken redirects are the most common way a migration
   quietly loses its rankings — and you find out weeks later in Search Console.
3. Publish the Microsoft Bookings page; put the real link in `site.json`.
4. **Lower the DNS TTL at your registrar to 300s and wait for the old TTL to
   expire** — do this a day ahead, or cutover takes hours instead of minutes.
5. Add the custom domain in Azure (`www.evolvegs.com` + apex). Let Azure issue
   the certificate.
6. Flip DNS. Watch. Verify HTTPS and the redirects on the real domain.
7. Submit the new sitemap in Google Search Console. Watch Coverage for 404s.
8. **Only then** cancel Wix. Not before — Wix holds your only copy of anything
   you failed to extract.

### Domain inconsistency to resolve

The site and email are **evolvegs.com**, but the File Preview app and its setup
guide point at **evolvegs.ca** (`support@evolvegs.ca`, licensing "through
evolvegs.ca"). Pick one, redirect the other. Worth settling while consolidating
onto Azure.

---

## Deliberately absent

| Not here | Why |
|---|---|
| Contact form backend | Decision: plain `mailto:`. No Functions, no email service, no spam filter. |
| Members area / auth | The login existed to gate booking. Microsoft Bookings does that without accounts. |
| Cookie banner | Nothing to consent to yet. Add one only if you add analytics. |
| Analytics | Add later if wanted. Note it will cost you the strict CSP in `staticwebapp.config.json`. |
