# Extraction

One-way tooling: pulls content **out** of Wix. It never writes into `src/`, so
you can re-run it any time without clobbering work you've done by hand.

## Run it

```bash
npm install
npm run crawl:install   # one-time, downloads Chromium (~130MB)
npm run crawl
```

Output lands in `extract/output/` (git-ignored — it's derived data, not source):

| Path | What it's for |
|---|---|
| `content/<slug>.md` | Raw copy. Port into `src/` by hand, page by page. |
| `screens/<slug>-desktop.png` | Visual reference — what the old page looked like. |
| `screens/<slug>-mobile.png` | Same at 390px. |
| `images/manifest.json` | Every image with its **original** (untransformed) Wix URL. |
| `report.json` | Per-page metadata, word counts, embeds, link counts. |

## Complete the URL list first

`urls.json` was built from the live nav and blog index, but the nav has a
**"More"** overflow menu that may hide pages. Before trusting the list:

1. Open <https://www.evolvegs.com/sitemap.xml> in a browser.
2. Wix splits it — follow the child sitemaps (`pages-sitemap.xml`,
   `blog-posts-sitemap.xml`).
3. Add anything missing to `urls.json`.

Orphan pages are normal on a site this age. Better to find them now than to
discover a 404 in Search Console three months after cutover.

## Why the browser

`curl https://www.evolvegs.com/what-we-do` returns nav + footer and an **empty
body**. Wix Thunderbolt renders content client-side, so HTTrack, wget, and every
"save website" utility produce hollow shells. Playwright runs a real Chromium,
waits for network idle, scrolls to trigger lazy-loading, then reads the DOM.

## Images

Wix image URLs embed a transform instruction:

```
https://static.wixstatic.com/media/087aa2_d20b26fc...~mv2.png/v1/fill/w_123,h_30,.../1.png
                                                              └─ strip from here ─┘
```

Everything from `/v1/` is a resize. The crawler strips it, so `manifest.json`
points at full-resolution originals.

**Faster alternative:** you own the Wix account — Media Manager will let you
bulk-download the originals directly, no scraping. Use the manifest to know
*which* ones you actually still need, then re-encode to WebP/AVIF for the new
site.

## What this deliberately does not do

It does not copy Wix's HTML or CSS. Wix's DOM is absolutely-positioned `<div>`s
with generated class names. Porting that markup to Azure would mean maintaining
Wix's output forever, minus the Wix editor that made it tolerable. Extract
content; rebuild markup from `src/_includes/base.njk`.
