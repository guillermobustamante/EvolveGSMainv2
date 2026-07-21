# ExtenView demo video brief

Two videos, two different jobs, both referenced from placeholder notes on
`/file-preview/` (`src/file-preview.md`). Neither exists yet — this doc is the
spec for recording them, and the exact markup to paste in once they do.

**Do not publish either clip, or swap the placeholders for real markup, until
both pass the release checklist in §4.** Shipping a demo that shows something
broken or unfinished is worse than showing no demo at all.

---

## 1. Video A — the silent proof loop

**Job:** always-visible proof, no click required. Sits right after the intro
paragraph on `/file-preview/`, before "What it opens."

| Spec | Value |
|---|---|
| Length | 10-20 seconds |
| Audio | None. Muted, autoplay, loop. |
| Resolution | 1920x1080 minimum, export at 2x if the source is 4K |
| Format | `.webm` (VP9) primary, `.mp4` (H.264) fallback |
| File size | Keep each file well under 5 MB — this plays on every visit, unprompted |

### Shot list

1. A SharePoint document library, real layout, **non-confidential sample
   files only** — no real client names, no real tenant data, no real project
   content. Use the demo tenant and sample library called out in the
   marketing brief's launch gates.
2. Select a file ExtenView supports (a `.bpmn` or `.ifc` reads clearly at
   small size) and show SharePoint's native "no preview available" failure —
   this is the whole point of the clip, don't skip or rush it.
3. Cut to selecting the same file with ExtenView installed: the "Open"
   command appears in the library command bar, click it.
4. The file opens **in the page**. Hold for a beat so it's legible.
5. 2-3 seconds of real interaction — pan/zoom a BPMN diagram or orbit an IFC
   model. This is what proves it's a live viewer and not a screenshot.
6. Loop cleanly back to frame 1, or fade.

### What NOT to include

- No narration, no captions burned in (it's silent and looping).
- No client/tenant names or real project data anywhere in frame.
- Nothing that isn't true today: don't show a format, an edit, or a feature
  that hasn't passed testing (see §4).

### Where it's hosted

**Self-hosted**, not YouTube — it needs to autoplay muted with zero
buffering/click delay, which a same-origin file does better than an embed.

1. Drop the exported files at:
   - `src/assets/video/extenview-demo-loop.webm`
   - `src/assets/video/extenview-demo-loop.mp4`
   - `src/assets/video/extenview-demo-loop-poster.jpg` (a static first-frame
     fallback image, ~1920x1080)
2. No build config changes needed — `eleventy.config.js` already passes
   through everything under `src/assets/`, so these land at
   `dist/assets/video/...` automatically.
3. No CSP changes needed — same-origin files are already covered by
   `default-src 'self'` in `staticwebapp.config.json`.

### Markup to paste in (replaces the "Video pending" note in the intro section)

```html
<video class="demo-loop" autoplay muted loop playsinline
  poster="/assets/video/extenview-demo-loop-poster.jpg"
  aria-label="A file SharePoint can't preview, opening live in ExtenView">
  <source src="/assets/video/extenview-demo-loop.webm" type="video/webm">
  <source src="/assets/video/extenview-demo-loop.mp4" type="video/mp4">
</video>
```

The `.demo-loop` CSS class already exists in `src/assets/css/brand.css`
(hard-ruled border, matches the brutalist system) — nothing to style.

**One thing to add at the same time:** a `prefers-reduced-motion` pause, so
motion-sensitive visitors get the static poster frame instead of a forced
loop. Add this to the inline `<script>` block at the bottom of
`src/_includes/base.njk`, inside the existing IIFE:

```js
var demoLoop = document.querySelector('.demo-loop');
if (demoLoop && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  demoLoop.removeAttribute('autoplay');
  demoLoop.pause();
}
```

---

## 2. Video B — the narrated walkthrough

**Job:** the considered-buyer proof. Linked from the "Want a walkthrough"
section near Plans — this is Primary CTA #2 from the marketing brief, "See a
two-minute SharePoint demo."

| Spec | Value |
|---|---|
| Length | ~2 minutes |
| Audio | Narrated. Plain, calm, practical — match the site's voice, no hype. |
| Resolution | 1920x1080 minimum |
| Captions | Include them (accessibility, and muted-autoplay viewers on socials) |

### Shot list

Cover all four format families in one continuous walkthrough, not just BPMN:

1. **Open** (~20s): the same "SharePoint can't preview this" problem as
   Video A, narrated — what the viewer is about to see solved.
2. **Process, decision & case models** (~30s): open a `.bpmn` file, show it's
   editable in-page, save it, mention DMN/CMMN work the same way.
3. **Enterprise architecture** (~20s): open an `.archimate` model, show view
   switching and element search.
4. **BIM & CAD** (~30s): open an IFC or STEP model, orbit/pan/zoom, select a
   part, show the model tree.
5. **Close** (~20s): back to the SharePoint library, state plainly what it
   is — "still your permissions, still your version history" — and where to
   go next (installing from Microsoft Marketplace, or booking a call).

### What NOT to include

Same rules as Video A, plus: don't narrate anything from the "claims
marketing must not use" list — no "replaces your CAD software," no implying
Microsoft endorsement, no promised time/cost savings without real customer
evidence.

### Where it's hosted

**YouTube**, unlisted is fine to start (doesn't need to be public until
launch). This matches the pattern the blog already uses — see any post with a
`video:` front-matter field (e.g. `src/blog/who-we-are-what-we-do.md`'s
siblings) for the existing `youtube-nocookie` embed style. No CSP change
needed: `staticwebapp.config.json` already allows
`https://www.youtube-nocookie.com` and `https://www.youtube.com` in
`frame-src`.

### Markup to paste in (replaces the "Video pending" note near Plans)

Once the video is uploaded and you have its YouTube ID:

```html
<div class="actions" style="margin-bottom: 20px">
  <a class="button" href="https://www.youtube.com/watch?v=YOUR_VIDEO_ID" target="_blank" rel="noopener">
    Watch the 2-minute demo
  </a>
</div>
```

Or, to embed it inline instead of linking out, use the same iframe pattern
already in the blog posts:

```html
<p>
  <iframe width="560" height="315"
    src="https://www.youtube-nocookie.com/embed/YOUR_VIDEO_ID"
    title="ExtenView for SharePoint — 2-minute demo"
    style="border: 2px solid var(--ink); max-width: 100%"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen loading="lazy"></iframe>
</p>
```

---

## 3. Also update once both are live

- `schemaType: Product` block in `src/file-preview.md` front matter could
  gain a `video:` field the same way blog posts do, so Video B gets
  `VideoObject` schema too (see `src/_includes/schema.njk`'s existing
  `{%- if video %}` block under the Article type — would need a small
  extension to also attach under `schemaType: Product`, since right now that
  block only fires for `ogType: article`). Flag this when the videos exist;
  it's a real GEO/AEO win (video rich results, video sitemaps) not worth
  wiring for a placeholder.
- Remove both `.note note--warning` "Video pending" blocks from
  `src/file-preview.md` when replaced.

## 4. Release checklist before either clip goes live

Straight from the marketing brief's own launch gates — don't skip these:

- [ ] Every format shown opens correctly on the actual release package, in
      current Edge and Chrome.
- [ ] BPMN/DMN/CMMN edit, save, reload and conflict handling all pass.
- [ ] No personal or real tenant information visible in any frame.
- [ ] Every claim in the narration matches `CAPABILITIES.md` exactly.
- [ ] Captions are present on Video B.
