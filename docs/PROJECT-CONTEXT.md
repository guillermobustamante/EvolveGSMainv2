# PROJECT CONTEXT — evolvegs-web

**Handoff document.** Everything decided, built, corrected, and still
outstanding as of **15 July 2026**. Written so a future session (yours or
Claude's) can pick this up cold without re-litigating settled decisions.

Target folder: `C:\Users\yetro\Evolve Global Solutions\Evolve Main - General\EvolveGSMainV2`
⚠️ Read [§10 Environment warning](#10-environment-warning) before `npm install` there.

---

## 1. What this is

Replacing the Wix site at **evolvegs.com** with a static site on **Azure Static
Web Apps**, built with **Eleventy (11ty)**, edited in VS Code.

**Not a 1:1 clone.** Content was extracted from Wix; markup is rebuilt from a
custom brutalist design system. Wix's DOM is absolutely-positioned `<div>`s with
generated class names — porting that markup means maintaining Wix's output
forever, minus the editor that made it tolerable.

**Architecture:** pure static. No server, no database, no forms backend, no auth.

---

## 2. Decisions on record

| Decision | Rationale |
|---|---|
| **Extract content, not markup** | Wix DOM is unmaintainable. |
| **Eleventy over hand-written HTML** | 10 pages sharing nav/footer/contact. One change, one place. Outputs plain static HTML — no lock-in. |
| **Eleventy over Astro/Next** | Nothing here is interactive beyond a nav dropdown. |
| **Azure Static Web Apps, Free tier** | $0, global CDN, certs, PR previews, GitHub Actions. |
| **Contact = plain `mailto:`** | User's call. Kills the entire backend. |
| **Members Area → Microsoft Bookings** | The Wix login existed *only* to let people book consulting time. Bookings does that with no accounts, is already paid for in M365, auto-creates the Teams meeting. Killed the whole Entra ID External ID workstream. |
| **Bookings: link out, not embed (initially)** | The iframe carries Microsoft's styling and won't match. Option B (embed) is commented in `src/book.md`. |
| **Port copy as-is, minus the cut list** | User's call. See §7. |
| **About / Services / Partners = homepage anchors** | **Matches the live site.** The Wix nav pointed all three at the homepage; they were never separate pages. Nav uses `/#about`, `/#services`, `/#partners`. |
| **No Wix stock photography carried over** | Modern Desk, Collaborating, Augmented Reality, Daytrading bitcoins — all generic Wix stock. The design is type-driven. Partner logos are the only images worth keeping. |
| **Blog: 4 posts as static markdown** | No CMS for four posts. |
| **Blog redirects: explicit 301s, not a wildcard** | A rewrite leaves each post live at two URLs (duplicate content), and Azure SWA's wildcard substitution into a redirect target is undocumented. Four posts, four rules. |
| **Design: brutalist / minimalist** | User brief, carried from the approved File Preview setup guide. |

---

## 3. ⚠️ Corrections to earlier analysis — read this

Claude made specific claims early on, from a partial fetch, that turned out to
be **wrong**. They are corrected here so they don't get re-imported as fact.

| Claimed | Reality |
|---|---|
| "Founded in 2000 … forefront of the industry" is on the homepage | **Not present anywhere on the live site.** |
| There's a Churchill quote | **Not present.** |
| There's a "Movers And Shakers" heading | **Not present.** |
| "Modern Desk" / "Modern Digital Watch" leaked as **visible body text** | **Overstated.** They're image **alt text** (raw filenames like `Modern Desk_edited_edited.jpg`). Real problem — accessibility and SEO — but not visible copy. |
| `/about-us` and `/partners` exist as standalone pages, causing duplicate content | **Wrong.** The nav points About us / Our Services / Partners at the **homepage**. They're anchors. No duplicate content. |
| `/what-we-do` is a real content page | Returns an **empty body**. Orphan. Redirected to `/#services`. |

**Lesson for future sessions:** verify against full page text before building a
cut list.

---

## 4. Current state

**Content ported. Nothing deployed. Build never executed.**

- ✅ Design system CSS — audited 15/15 across 8 breakpoints
- ✅ Layouts: `base.njk`, `nav.njk`, `footer.njk`, `post.njk`
- ✅ Brand assets extracted from `evolve_brand_kit.docx` (logo + favicons)
- ✅ **Homepage — real copy ported** (800 words)
- ✅ **Document Management — real copy + pricing table** (427 words)
- ✅ **PLM Integration** (188 words) · **Power BI** (207 words)
- ✅ **All 4 blog posts ported** with dates, authors, YouTube embeds
- ✅ `/book/` page (Bookings) · `/404`
- ✅ Redirect map — 15 routes
- ✅ GitHub Actions workflow · `npm run verify` redirect checker
- ✅ All internal links resolve; all YAML/JSON parses
- ⬜ Bookings URL — placeholder
- ⬜ Partner logos — not downloaded
- ⬜ Sansation web fonts — falling back to Segoe UI
- ⬜ **Never built** — see §8

### How the content was actually extracted

**Not** with `extract/crawl.mjs`. Claude's sandbox blocks evolvegs.com
(`x-deny-reason: host_not_allowed`), so the Playwright crawler could not run
there. Content was pulled page-by-page with Claude's own fetch tool, which
returned **full rendered content for every page except `/video-gallery`**
(members-gated, being deleted anyway).

`extract/crawl.mjs` is still in the repo and still works — run it on **your**
machine if you want screenshots of the old site for reference, or to re-check
for pages the nav hides behind "More".

---

## 5. File map

```
src/
├── _data/site.json        ← SINGLE SOURCE OF TRUTH: phone, email, nav, bookingUrl
├── _includes/
│   ├── base.njk           ← page shell: <head>, hero, nav, footer, nav JS
│   ├── nav.njk  footer.njk  post.njk
├── assets/css/brand.css   ← THE DESIGN SYSTEM
├── assets/img/            ← logo.png, favicon-32, apple-touch-icon, icon-512
├── index.md               ← homepage (About/Services/Partners anchors live here)
├── document-management.md ← from /approvals — HAS PRICING
├── plm-integration.md     ← from /general-1
├── power-bi.md            ← from /blank-3
├── book.md                ← Microsoft Bookings (replaces the Wix login)
├── blog.njk               ← blog index
├── blog/                  ← 4 posts
└── 404.md

extract/                   ← Wix crawler (optional now — content already ported)
scripts/verify-redirects.mjs
staticwebapp.config.json   ← 15 redirects + CSP + security headers
eleventy.config.js
```

### The one rule

**Never hardcode contact details, nav items, or the booking URL in a page.**
They live in `src/_data/site.json`. Change the phone number once → all pages.

---

## 6. Design system

`src/assets/css/brand.css`. Read the header comments before changing anything.

**House style:** ink on white, hard rules, no shadows, no gradients, no rounded
corners. Teal (`#007FA6`) is the *only* accent — headings, rules, interactive
states. Cyan (`#36C9E8`) for rare highlights. White space does part of the
branding work (brand kit §6).

Tokens come from `evolve_brand_kit.docx` §3. One deviation: `--ink` is `#1C1C1C`
not the kit's `#222222` — imperceptible, clears WCAG AAA at body sizes.

**Components:** `.shell` `.hero` `.spec` `.section` `.cards` `.split` `.note`
`.button` `.tag` `.posts` `.table-scroll`

**`.spec` is the signature element** — hard-ruled grid of real facts. Use where
a template would reach for a stat card. Keep entries factual.

**On `.section` numbering:** only number genuinely sequential things. Otherwise
`.section--plain`. Decorative numbering is what this design avoids.

### ⚠️ CSS trap already hit once

`base.njk` writes `style="--spec-cols: 4"` inline from front matter. **Inline
styles outrank stylesheets**, so `@media { .spec { --spec-cols: 2 } }` is
silently ignored — the strip stayed 4 columns at 390px (90px columns).
Responsive overrides must set `grid-template-columns` **directly**. Same for
`.cards` / `--card-cols`. Commented in the CSS.

---

## 7. What was cut, and why

Rebuilt from the **actual** live text (see §3 — the first cut list was wrong).

| Cut | Where | Why |
|---|---|---|
| "In order to provide excellent solutions, we dedicate time and resources to research the market needs and our users' habits and motives. We have, and will continue to work tirelessly to become the technological standard, providing big picture insights which industry leaders not only approve of, but also depend on. Get in touch to learn more." | Homepage, About Us | Verbatim Wix "About Us" template filler |
| "So why wait? Contact us today and let's get started on your journey to success!" | Homepage ×2 | Wix filler, duplicated |
| Literal `.............` mid-sentence | /approvals | Unfinished placeholder |
| Closing paragraph repeating the previous one | Sharegate post | Duplicate |
| Wix stock photos | Everywhere | Generic; design is type-driven |
| Log In / "Free members" gate | Nav, /video-gallery | Replaced by `/book/` |

**Typos fixed:** "achive" → "achieve" (homepage); "SharePoin Online" →
"SharePoint Online" (/approvals). Third-person slip "They understand" →
"We understand" (who-we-are post).

**Kept verbatim:** boutique-consulting paragraph, How/Why we do this, Cloud
migration, all four service blurbs, PLM copy, all six Power BI blurbs, **the
full pricing table**, all four blog posts.

---

## 8. Known issues & what's unverified

| Item | Status |
|---|---|
| **Build never executed** | Claude's sandbox has no network and no npm cache — `npm install` returns 403. Verified statically instead: all YAML parses, all JSON parses, all `if`/`for` balance, all filters exist, all front-matter keys are read by the layout, all internal links resolve, both `.mjs` pass `node --check`. **But no green build.** Expect a possible small template hiccup on first `npm start`. |
| **"Buy Now" buttons went nowhere** | On Wix, all three pricing buttons linked back to `/approvals` itself. They were never wired up. Decide where they should go — Bookings? Stripe? Invoice by email? — before launch. Currently the pricing table has no buttons, just a Book/email CTA below it. |
| **Partner logos not downloaded** | Sandbox can't reach wixstatic.com. URLs are in a TODO comment in `src/index.md`. Strip everything from `/v1/` for the original. |
| **Sansation not web-safe** | Pages fall back to Segoe UI. Drop `.woff2` into `src/assets/fonts/`, uncomment the `@font-face` block in `brand.css`, **confirm the licence covers web embedding** (separate grant from desktop). |
| **Bookings URL is a placeholder** | `site.json` → `bookingUrl`. Setup steps at the top of `src/book.md`. |
| **"More" nav overflow never enumerated** | The Wix nav has a "More" menu that may hide pages. Check `https://www.evolvegs.com/sitemap.xml` (Wix splits it — follow child sitemaps) before cutover. |
| **Domain inconsistency** | Site + email are **evolvegs.com**; the File Preview app and its setup guide use **evolvegs.ca** (`support@evolvegs.ca`). Pick one, redirect the other. |
| **CSP breaks if analytics added** | The strict CSP in `staticwebapp.config.json` is only possible because there's no third-party JS. |
| **Embedding Bookings needs a CSP change** | Add `frame-src https://outlook.office365.com https://outlook.office.com`. |

### ⚠️ `staticwebapp.config.json` has no comments — don't add `"//"` keys

Hit during first deploy (2026-07-20): the file had `"//": "..."` comment keys scattered
through it, including one inside `globalHeaders`. Azure sends every key in
`globalHeaders` as a literal HTTP response header on *every* response — `//` isn't a
legal HTTP header name (RFC 7230), so response construction failed **site-wide**,
including the homepage, as a 502. JSON has no comment syntax; don't fake one with a
`"//"` key anywhere in this file. Document rule rationale here instead:

- **Wix → Azure redirect map** (`/general-1`, `/blank-3`, `/approvals`, `/about-us`,
  `/what-we-do`, `/partners`, `/video-gallery`, `/account/*`, `/profile/*`, `/post/*`):
  every old URL must land somewhere or the inbound links and search equity attached to
  it are lost. 301 = permanent, which is what tells Google to move the ranking across.
  `/about-us`, `/what-we-do`, `/partners` were homepage anchors on Wix, not pages —
  kept as belt-and-braces redirects in case the URL was ever published anywhere.
  `/what-we-do` itself returned an empty body on the live site (orphan page), sent to
  `/#services` rather than 404. `/video-gallery` was the members-gated area; the login
  existed only to gate booking, so both the gate and the gallery redirect to `/book/`.
- **`/post/<slug>` redirects are enumerated explicitly, not wildcarded**: Azure SWA's
  wildcard substitution into a redirect target isn't something to gamble search equity
  on, and a rewrite would leave the same post live at two URLs (duplicate content).
  `/post/*` is a safety net for any URL not explicitly listed (an unpublished draft, a
  post the crawl missed) — it lands on the blog index instead of a 404. Add a line for
  every new post migrated from Wix (new posts written after cutover don't need one).
- **`/assets/fonts/*` cached a year, immutable**: filenames never change and neither
  does content once shipped.
- **`/assets/img/*` cached a week**: images (logos, OG cards, icons) change
  occasionally; a week balances repeat-visit speed against a stale asset lingering.
- **`/assets/css/*` cached an hour only**: no content hashing yet and still actively
  iterated on — a short cache keeps a deploy visible to returning visitors same-day.
- **CSP has no `static.wixstatic.com`**: partner logos are downloaded and served
  locally now, so that origin was dropped from `img-src`.

---

## 9. Cutover runbook

Order matters.

1. `npm start`, review every page.
2. Push to GitHub → Azure Portal → **Static Web App** → Free → GitHub source →
   branch `main` → preset **Custom**, app location `dist`, output location *(blank)*.
3. Deploy to the default `*.azurestaticapps.net` URL. Click everything.
4. **Verify redirects before touching DNS:**
   ```bash
   npm run verify -- https://<your-app>.azurestaticapps.net
   ```
   Checks every old Wix URL 301s correctly and every page returns 200. Exits
   non-zero if not. Broken redirects are the most common way a migration quietly
   loses rankings — you find out weeks later in Search Console.
5. Publish the Bookings page; real link into `site.json`.
6. **Lower DNS TTL to 300s a day ahead** and let the old TTL expire — otherwise
   cutover takes hours, not minutes.
7. Add custom domain in Azure (`www` + apex). Let Azure issue certs.
8. Flip DNS. Re-run `npm run verify` against the live domain.
9. Submit the sitemap in Google Search Console. Watch Coverage for 404s.
10. **Only then cancel Wix.** It holds the only copy of anything missed.

---

## 10. Environment warning

That target path is a **OneDrive / SharePoint-synced folder**
(`Evolve Global Solutions\Evolve Main - General\...` is the Teams sync pattern).

`npm install` creates **tens of thousands of small files** in `node_modules`.
In a synced folder that means: sync thrash, random `EPERM`/`EBUSY` build
failures from file locks, slow builds, a confused file watcher, and SharePoint
storage burned on files that are 100% reproducible from `package.json`.

**Recommended:** keep the repo on a local path (`C:\dev\EvolveGSMainV2`) and use
**GitHub** for backup and sharing — which you need anyway for the Azure deploy.
That's what version control is for; OneDrive is a poor substitute.

If it must live in the synced folder, exclude `node_modules` and `dist` via the
OneDrive client (Settings → Account → Choose folders). OneDrive does **not**
read `.gitignore`.

---

## 11. Getting started in VS Code

```bash
cd <project folder>
code .
# accept the recommended-extensions prompt
node -v          # need 18+; CI pins 20
npm install
npm start        # http://localhost:8080, live reload
git init && git add -A && git commit -m "Initial scaffold + content port"
```

If `npm start` throws, paste the **verbatim** error to Claude.

**Don't deploy until you've reviewed all 10 pages locally.**

---

## 12. Resuming with Claude

Paste this file into a new chat. Useful openers:

- *"`npm start` gave me this error: …"*
- *"Wire up the pricing Buy Now buttons"* — see §8; needs a decision first.
- *"Add the partner logos"* — download them first; sandbox can't reach wixstatic.
- *"Turn brand.css into a reusable skill"* — **outstanding request.** Asked for
  after the File Preview setup guide was approved; the conversation moved to the
  Wix migration before it was built. The system now lives in `brand.css` +
  `base.njk` and needs packaging so future pages inherit it automatically.

### Related artifacts from the same conversation

- `file-preview-setup.html` — approved brutalist setup guide for the File
  Preview AppSource app. **The design origin for this whole system.**
- `evolve_brand_kit.docx` — colours, type, logo rules.

### Facts about the old site worth keeping

- Wix (Thunderbolt) renders bodies client-side. `curl` on `/what-we-do` returns
  nav + footer, empty body. That's why HTTrack/wget/"save website" tools fail.
- Old slugs: `/general-1` (PLM), `/blank-3` (Power BI), `/approvals` (Doc Mgmt),
  `/video-gallery` (members-gated, empty to non-members).
- Wix image URLs: strip everything from `/v1/` for the original upload.
- Blog: 4 posts, all Guillermo Bustamante, Feb 2023 – Jun 2024.
- Partners: Pinzon Analytics, Microsoft, BIinform.
- Phone +1-416-560-4137 · hi@evolvegs.com · LinkedIn `guillermoabustamante` ·
  Twitter `@evolveglobals` · ©2020 Evolve Global Solutions Inc.
