---
title: "Introducing ExtenView: Open CAD, BIM and Process Files in SharePoint, Without Downloading"
date: 2026-07-16
author: Guillermo Bustamante
description: Your engineering and operations files live in SharePoint, but SharePoint can't open them. ExtenView adds in-page preview for BPMN, draw.io, Mermaid, IFC and STEP files, with no download and no desktop app. Here's why it matters for the people who own the tooling budget.
metaTitle: "Introducing ExtenView: View CAD, BIM & Process Files in SharePoint | Evolve Global Solutions"
ogImage: /assets/img/og-extenview.png
---

Ask any operations or engineering leader where their process diagrams, building models and CAD files live, and the answer is almost always the same: **SharePoint**. Ask them how their people actually *look* at those files, and the answer gets uncomfortable: download a copy, launch a specialist desktop app, hope it's the right version, and hope the person needing a two-minute look happens to have a CAD or BIM licence at all.

That gap between *stored in SharePoint* and *usable in SharePoint* is quietly expensive. Today we're introducing the product we built to close it.

## What ExtenView is

**ExtenView for SharePoint** is a SharePoint-native viewer for the files Microsoft 365 leaves on the table. It adds a preview command to your document libraries so supported files open **in the page**, with no download, no separate application, and no leaving Microsoft 365.

It opens:

- **BPMN 2.0** process diagrams: view *and* edit, in the browser
- **draw.io / diagrams.net** diagrams and **Mermaid** text diagrams
- **IFC** building information models (BIM): a browser 3D viewer with orbit, pan, zoom and a model tree
- **STEP** CAD models (`.step` / `.stp`): orbit, pan, zoom, fit, model tree, search, and part show/hide

BPMN and Mermaid are editable in the browser. IFC and STEP are viewers built for preview, orientation and lightweight review, the "let me just check that" moment, not full BIM or CAD authoring.

## Why decision-makers should care

This isn't a novelty viewer. It removes three costs that rarely show up on a single line item but add up across a year:

1. **Wasted specialist licences.** When the only way to glance at a model is to open Revit, SolidWorks or a full CAD suite, you either buy more seats than you need or you make people queue for the ones you have. A reviewer, an approver, a project manager, a client: most of them need to *look*, not *author*. ExtenView lets them look with the tools they already pay for, SharePoint and Microsoft 365.

2. **Ungoverned copies.** Every download is a file that has now left your governance perimeter and is sitting on a laptop, in an email, or in a personal drive, stale the moment the source changes. Keeping the review in SharePoint keeps a single source of truth, with its permissions and version history intact.

3. **Context switching.** Pulling people out of Teams and SharePoint into desktop tools breaks flow and slows approvals. In-page preview keeps the work where the work already happens.

## Built to pass the security conversation

The first question a serious buyer asks is "where does our data go?" So we designed for that answer up front.

- **It runs as the signed-in user.** ExtenView reads and writes through SharePoint using each person's own permissions. It never grants access to a file someone couldn't already open.
- **The viewers run in the browser.** The BPMN, Mermaid, IFC and STEP engines are bundled in the app, so those files are **not** sent to any outside service.
- **The one external option is opt-in and disclosed.** draw.io mode uses the external diagrams.net service. It's **off by default**, and when an administrator turns it on, the app tells users plainly that diagram XML is sent from their browser to diagrams.net.
- **Admins stay in control.** A tenant administrator chooses exactly which file types are enabled across the tenant.

## How it's licensed, and why the entry price is zero

ExtenView is coming to **Microsoft AppSource**, and installation is free. A tenant admin installs it, and the **Free tier works immediately**: every format viewable, BPMN editing, up to 20 declared users.

Paid tiers unlock organization-wide editing, the IFC and STEP viewers beyond 20 users, and support:

<div class="table-scroll">
<table>
<thead><tr><th>Plan</th><th>Price (CAD/yr)</th><th>For</th></tr></thead>
<tbody>
<tr><td>Free</td><td>$0</td><td>Small teams and evaluation</td></tr>
<tr><td>Professional</td><td>$490</td><td>Standardizing on the viewers org-wide</td></tr>
<tr><td>Business</td><td>$1,490</td><td>Multi-site and support-sensitive teams</td></tr>
<tr><td>Enterprise</td><td>from $2,990</td><td>Procurement-led and regulated buyers</td></tr>
</tbody>
</table>
</div>

Paid tiers are unlocked with a signed organization licence token that the app verifies locally and stores in your own SharePoint. BPMN view/edit and Mermaid view are never licence-gated.

## Who it's for

If your organization keeps **process documentation**, **building models** or **CAD parts** in SharePoint (and most manufacturers, AEC firms, and operations-heavy businesses on Microsoft 365 do), ExtenView turns those libraries from a filing cabinet into something people can actually use.

## See it against your own files

We're rolling ExtenView out on AppSource now. The fastest way to judge it is to watch it open *your* libraries, not a demo tenant.

- **[Book a live demo](/book/)**: 30 minutes, against your real document libraries.
- **[See the full capability and pricing breakdown](/file-preview/).**
- Prefer email? Reach us at [hi@evolvegs.com](mailto:hi@evolvegs.com?subject=ExtenView%20for%20SharePoint) and we'll tell you the moment it's listed.

Stop downloading files to look at them. Open them where they already live.
