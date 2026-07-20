# ExtenView for SharePoint — Go-to-Market Campaign

**Objective:** Position ExtenView in front of the people who own the Microsoft 365,
engineering-IT and operations tooling budget, and convert them into AppSource
installs and licensed organizations.

**Launch window:** AppSource listing in the next few weeks (target: within 4 weeks of
this document). Everything below is sequenced around that listing date = **Day 0**.

---

## 1. Positioning

**One-liner:** *Open the file. Stay in SharePoint.*

**Positioning statement:**
> For Microsoft 365 organizations that store engineering, operations and architecture
> files in SharePoint, **ExtenView** is a SharePoint-native viewer that opens BPMN,
> draw.io, Mermaid, IFC (BIM) and STEP (CAD) files in-page — no download, no desktop
> app, under each user's existing SharePoint permissions. Unlike buying more CAD/BIM
> seats or forcing downloads, ExtenView lets everyone who needs to *look* do so with
> the tools they already pay for.

**Category:** SharePoint-native file preview / in-page viewer for engineering & process files.

**Three proof pillars (repeat everywhere):**
1. **No download, no desktop app** — the file opens where it already lives.
2. **Governed by SharePoint** — runs as the signed-in user; viewers run in-browser; nothing leaves the tenant except opt-in, disclosed draw.io.
3. **Free to start** — install free from AppSource; Free tier is genuinely usable (20 users).

---

## 2. Ideal customer profile & the decision-makers

**Firmographic ICP:** Microsoft 365 organizations, 200–5,000 seats, in
manufacturing, AEC (architecture/engineering/construction), industrial, utilities,
and operations-heavy services — anyone with CAD/BIM/process files in SharePoint.

**The five decision-makers to target (and the line that lands with each):**

| Role | What they own | The hook |
|---|---|---|
| **Head of IT / M365 lead** | Tooling budget, tenant governance | "Stop buying view-only CAD seats. Governed by SharePoint permissions, admin-controlled." |
| **Engineering / Eng-IT manager** | Reviewer productivity, PLM/CAD stack | "Your reviewers and approvers can see the model without a CAD licence." |
| **BIM / VDC manager (AEC)** | Model coordination, IFC workflows | "Quick IFC look-ups in SharePoint — no Navisworks seat for a two-minute check." |
| **Operations / process owner** | BPMN & process documentation | "Your process diagrams are finally viewable and editable where they live." |
| **CISO / security & compliance** | Data-egress risk | "Runs as the user, viewers in-browser, external calls opt-in and disclosed." |

---

## 3. Messaging matrix (by objection)

| They think… | We say… |
|---|---|
| "We already have SharePoint preview." | SharePoint previews Office files. It does **not** open BPMN, IFC or STEP. |
| "Just download it." | Every download is an ungoverned, instantly-stale copy off your governance perimeter. |
| "We'll buy more CAD/BIM seats." | Most people need to *look*, not *author*. Don't pay authoring prices for viewing. |
| "Is our IP leaving the tenant?" | Viewers are bundled and run in-browser. Only opt-in draw.io calls out, and it's disclosed. |
| "Rollout will be painful." | Admin installs from AppSource, picks the enabled formats, done. Free tier works immediately. |

---

## 4. Channels & tactics

### A. Microsoft AppSource (the center of gravity)
- Optimize the listing: title + subtitle carry "view CAD, BIM, BPMN in SharePoint without downloading."
- Screenshots of **each** viewer (BPMN, IFC, STEP) + the security/admin panel.
- 90-second demo video (see content assets).
- Clear Free-tier callout — free installs are the top-of-funnel engine.

### B. Owned — the evolvegs.com site (done in this pass)
- Landing page: **/file-preview/** (live, with Product + FAQ schema).
- Launch blog post (live) — the decision-maker narrative.
- Both interlink to **/book/** for demos.

### C. LinkedIn (primary demand channel for B2B decision-makers)
- Founder-led posts from Guillermo's profile (higher reach than a company page).
- 3 posts/week for 3 weeks around launch (calendar in §6).
- Repurpose each viewer as a short screen-capture clip.

### D. Email / direct outreach (ABM to named accounts)
- Build a list of 50–100 target accounts fitting the ICP (existing contacts, LinkedIn, PLM/CAD user communities).
- 3-touch sequence (see §7), personalized by role using the hooks in §2.

### E. Communities & partners
- Microsoft 365 / SharePoint community (Reddit r/sharepoint, M365 PnP, tech community forums) — value-first, not spammy.
- Co-market through existing partners (Pinzon Analytics, BIinform) where the audience overlaps.
- BIM/CAD-in-M365 niche groups.

---

## 5. Content assets to produce

| Asset | Purpose | Status |
|---|---|---|
| /file-preview/ landing page | Conversion destination | ✅ Built |
| Launch blog post | Narrative + SEO/AEO | ✅ Built |
| 90-sec AppSource demo video | Listing + LinkedIn | ⬜ To record |
| 3× viewer clips (BPMN / IFC / STEP) | LinkedIn, email | ⬜ To record |
| 1200×630 OG share image | Social cards | ⬜ To design |
| One-page PDF for sales/ABM | Direct outreach leave-behind | ⬜ To design |
| Security one-pager | CISO objection | ⬜ To design (source: CAPABILITIES.md License/Security) |

---

## 6. Launch content calendar (LinkedIn, founder-led)

**Week −1 (tease):**
- *Mon:* "Where do your CAD and building models live? Probably SharePoint. Can you open them there? …" (problem post, no product)
- *Wed:* Poll — "How does your team look at a CAD/BIM file stored in SharePoint?" (Download it / Open a desktop app / We don't)
- *Fri:* "Next week we're releasing something for everyone who answered 'download it.'" (tease + clip)

**Week 0 (launch, Day 0 = AppSource live):**
- *Mon (Day 0):* Launch post — link to AppSource + /file-preview/. Lead with the demo video.
- *Wed:* IFC clip — "A building model, opened in SharePoint, no Navisworks seat." → /file-preview/
- *Fri:* Security angle — "The first question buyers ask is where the data goes. Here's our answer." → blog

**Week +1 (proof & depth):**
- *Mon:* STEP/CAD clip — reviewer use case.
- *Wed:* "Free tier, 20 users, installs from AppSource in minutes" — reduce friction.
- *Fri:* BPMN edit clip — "Not just viewing — edit process diagrams in the browser."

**Week +2 (social proof):** first-install shout-outs, a short customer/quote if available, recap post with metrics.

---

## 7. ABM email sequence (3 touches, ~4 business days apart)

**Touch 1 — problem (subject: "Opening CAD/BIM files in SharePoint")**
> Hi {First} — quick one. Your team keeps {models/drawings/process diagrams} in
> SharePoint, but SharePoint can't open them, so people download a copy or open a
> desktop app just to take a look. We just launched **ExtenView** on Microsoft
> AppSource — it opens BPMN, IFC (BIM) and STEP (CAD) files right inside the
> document library, no download, under existing SharePoint permissions. Free to
> install. Worth a 20-minute look against your own libraries?

**Touch 2 — proof (subject: "60-second look")**
> Following up with a 60-second clip of ExtenView opening an IFC model inside
> SharePoint {link}. The free tier covers 20 users — happy to walk your admin
> through the AppSource install.

**Touch 3 — breakup (subject: "Close the loop?")**
> Last note from me — if in-page CAD/BIM/process preview in SharePoint isn't a
> priority this quarter, no problem. If it is, the demo link is here {link} and the
> Free tier is on AppSource whenever you want to try it.

---

## 8. Domain — DECIDED: evolvegs.com is canonical

**evolvegs.com** is the canonical brand domain. All site metadata (canonical tags,
Open Graph, JSON-LD) already points there. Remaining task is infrastructure, not
content: set a **301 redirect from evolvegs.ca → evolvegs.com** at the registrar/DNS
or hosting layer (apex + www) so no traffic or SEO authority is stranded on .ca.

Note: the Microsoft Bookings page lives at an `@evolvegs.ca` tenant mailbox
(`outlook.office.com/book/EvolveGlobalSolutions@evolvegs.ca/...`). That's just the M365
tenant address behind Microsoft's own Bookings host — it does not conflict with the
public-facing canonical domain and needs no change. The ExtenView licence-purchase
flow and AppSource listing links should use evolvegs.com.

---

## 9. Metrics (define success up front)

| Funnel stage | Metric | 90-day target (set with owner) |
|---|---|---|
| Awareness | LinkedIn impressions / clip views | — |
| Interest | /file-preview/ sessions, blog reads | — |
| Consideration | Demo bookings via /book/ | — |
| Activation | AppSource **installs** | — |
| Revenue | Paid-tier licence conversions | — |

Instrument /file-preview/ and /book/ before launch (note: the site's strict CSP
currently blocks third-party analytics — plan a privacy-friendly, self-hosted or
CSP-compatible analytics approach, or add the specific domains to the CSP).

---

## 10. Pre-launch checklist

- [ ] AppSource listing approved and scheduled
- [x] Canonical domain decided: **evolvegs.com**
- [ ] Set 301 redirect evolvegs.ca → evolvegs.com (apex + www) at DNS/registrar
- [ ] Record demo video + 3 viewer clips
- [ ] Design 1200×630 OG image and one-page PDF
- [x] Real Microsoft Bookings URL set in `site.json` — /book/ demos work
- [ ] Instrument analytics (CSP-compatible)
- [ ] Warm up the ABM list (50–100 named accounts, role-tagged)
- [ ] Schedule Week −1 LinkedIn posts
