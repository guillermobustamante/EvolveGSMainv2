---
layout: base.njk
title: ExtenView for SharePoint
heroTitle: "Open the file.<br><em>Stay in SharePoint.</em>"
metaTitle: "ExtenView: BPMN, DMN, CMMN, ArchiMate, IFC & STEP Viewer for SharePoint | Evolve Global Solutions"
description: "ExtenView opens BPMN, DMN, CMMN, ArchiMate, draw.io, Mermaid, IFC and STEP files inside your SharePoint document library, without downloading them first. Free tier on Microsoft Marketplace."
lead: A SharePoint-native viewer for the specialist files your other apps can't open. Process, decision and case models, enterprise architecture, diagrams, building models and CAD parts, opened in the browser under your existing SharePoint permissions.
schemaType: Product
productName: ExtenView for SharePoint
operatingSystem: SharePoint Online, Microsoft 365
ogType: website
ogImage: /assets/img/og-extenview.png
spec:
  - value: Process, decision & case models
    note: BPMN · DMN · CMMN, view & edit by default
  - value: Enterprise architecture
    note: ArchiMate, read-only, admin-enabled
  - value: Diagrams
    note: draw.io · Mermaid, admin-configurable
  - value: BIM & CAD
    note: IFC · STEP, lightweight 3D review
offers:
  - name: Free
    price: "0"
    currency: CAD
    billing: All formats view; BPMN, DMN and CMMN editing; up to 20 declared users; community support. Free to install from Microsoft Marketplace.
  - name: Professional
    price: "490"
    currency: CAD
    billing: Per organization, per year. Adds draw.io and organization-wide process-model editing, IFC and STEP viewers beyond 20 users, and email support within 2 business days.
  - name: Business
    price: "1490"
    currency: CAD
    billing: Per organization, per year. Professional plus priority support within 1 business day and multi-site configuration assistance.
  - name: Enterprise
    price: "2990"
    currency: CAD
    billing: Per organization, per year (from). Business plus invoice/PO handling, a data-processing addendum on request, and roadmap input.
faq:
  - q: What file types does ExtenView open in SharePoint?
    a: "Eight formats across four families. Process, decision and case models: BPMN (.bpmn), DMN (.dmn) and CMMN (.cmmn), all viewable and editable in the browser by default, with older DMN files migrated in memory to the current format on open. Enterprise architecture: ArchiMate (.archimate), a read-only viewer an administrator turns on. Diagrams: draw.io (.drawio) and Mermaid (.mmd, .mermaid), both admin-configurable for viewing and editing. BIM and CAD: IFC (.ifc) and STEP (.step, .stp), browser-based 3D viewers for preview and lightweight review. Note that DMN and CMMN display the bpmn.io library's required watermark."
  - q: Do users have to download the file or open a desktop application first?
    a: No. Users select a supported file in a SharePoint document library and it opens in the page, without first downloading it or switching to a separate application.
  - q: Does ExtenView execute workflows, evaluate decisions or simulate cases?
    a: No. It models and displays BPMN, DMN and CMMN files, and it protects saves with SharePoint's version-conflict checks, but it does not execute processes, evaluate decisions or run case simulations. It's a viewer and modeler, not an execution engine.
  - q: Is it secure? Where does our data go?
    a: "File access uses the signed-in user's normal SharePoint permissions, so ExtenView never grants access to a file someone could not already open. The BPMN, DMN, CMMN, ArchiMate, Mermaid, IFC and STEP engines are bundled in the app and run in the browser, so those files are not sent to any external service. The one exception is draw.io, which uses the external diagrams.net service, is off by default, and clearly discloses that diagram XML is sent from the user's browser to diagrams.net when an administrator enables it."
  - q: How is it installed and licensed?
    a: "A tenant administrator installs it from Microsoft Marketplace, and installation is free. The Free tier works immediately: every format is viewable, and BPMN, DMN and CMMN are editable, for up to 20 declared users. Paid tiers (Professional, Business, Enterprise) are unlocked by a signed organization license token purchased through Evolve; the app verifies the token locally in the browser and stores it in your own SharePoint settings list."
  - q: Can it edit CAD, BIM or architecture files, or just view them?
    a: "IFC, STEP and ArchiMate are view-only in this release: orientation, search, pan/zoom and lightweight review, not authoring. IFC has no section, measurement or spatial-tree tools; STEP has no editing, measurement, section cuts or PMI display; ArchiMate has no editing, validation or repository management. BPMN, DMN and CMMN are the formats with real in-browser editing."
  - q: Are there file size limits?
    a: Yes, because files render in the browser. Mermaid refuses files over 200 KB of text. IFC warns at 75 MB and refuses above 300 MB. STEP warns at 50 MB and refuses above 300 MB. Very large or dense models depend on the device's memory and may load slowly, and some detail may not render.
  - q: Who is ExtenView actually built for?
    a: Process, quality and governance teams managing BPMN, DMN or CMMN models; enterprise architects publishing ArchiMate views; engineering, manufacturing, BIM and construction teams whose non-CAD staff need to inspect IFC or STEP models; IT and digital workplace teams standardizing on one SharePoint viewer instead of several one-off tools; and Microsoft 365 partners who need a repeatable answer for specialist file types in client engagements.
---

<section class="section section--plain">
  <div class="section__body">
    <h2>The files Microsoft 365 leaves on the table</h2>
    <p>Your teams already keep everything in SharePoint, but SharePoint can't open the files that matter most to process, architecture, engineering and construction work. A process diagram, an architecture model, a building model, a CAD part: today that means downloading the file and launching a specialist desktop app, asking a licensed colleague to open it for you, or not looking at all.</p>
    <p>ExtenView closes that gap without trying to replace the specialist tools you already have. Most alternatives cover one format and pull people out of SharePoint to use them. ExtenView is a multi-format access layer that keeps process, architecture, BIM and mechanical-model review inside the document library that already governs permissions and version history.</p>

    <div class="note note--warning">
      <p class="note__label">Video pending</p>
      <p>A silent, 10 to 20 second looping clip belongs here: a file SharePoint can't preview, then the same file opening live in ExtenView. Full shot list and the exact markup to drop in once it exists: <code>docs/EvolveMarketing/extenview-demo-video-brief.md</code>.</p>
    </div>
  </div>
</section>

<section class="section section--plain section--band section--dark">
  <div class="section__body">
    <h2>What it opens</h2>
    <div class="cards" style="--card-cols: 4">
      <div class="card">
        <h3>Process, decision &amp; case models</h3>
        <p><strong>BPMN</strong>, <strong>DMN</strong> and <strong>CMMN</strong> view and edit in-page by default. Modeling only: ExtenView doesn't execute workflows, evaluate decisions or simulate cases.</p>
      </div>
      <div class="card">
        <h3>Enterprise architecture</h3>
        <p><strong>ArchiMate</strong> models open read-only when an administrator enables them: views, search, element details, pan and zoom.</p>
      </div>
      <div class="card">
        <h3>Diagrams</h3>
        <p><strong>draw.io</strong> and <strong>Mermaid</strong> diagrams render in-page, with editing available depending on admin configuration.</p>
      </div>
      <div class="card">
        <h3>BIM &amp; CAD</h3>
        <p><strong>IFC</strong> building models and <strong>STEP</strong> parts open in a browser 3D viewer: orbit, pan, zoom, model tree, search and part selection. Lightweight review, not authoring.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--plain">
  <div class="section__body">
    <h2>Who it's for</h2>
    <ul class="tagwall">
      <li>Process &amp; quality teams</li>
      <li>Enterprise architecture</li>
      <li>Engineering &amp; manufacturing</li>
      <li>BIM &amp; construction</li>
      <li>IT &amp; digital workplace</li>
      <li>Microsoft 365 partners</li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="section__marker"><b>01</b><span>Why</span></div>
  <div class="section__body">
    <h2>Fewer downloads, less context switching</h2>
    <p>Every time someone downloads a model to check one detail, you lose time and create an ungoverned copy on a laptop. ExtenView keeps the review inside SharePoint, so the file, its permissions and its version history stay in one place.</p>
  </div>
</section>

<section class="section">
  <div class="section__marker"><b>02</b><span>Security</span></div>
  <div class="section__body">
    <h2>Runs as the user, governed by SharePoint</h2>
    <p>ExtenView reads and writes through SharePoint using the signed-in user's own permissions. It doesn't grant access to anything a person couldn't already open, and the BPMN, DMN, CMMN, ArchiMate, Mermaid, IFC and STEP engines all run entirely in the browser, so nothing is shipped to an outside service. Administrators choose exactly which optional file types are enabled tenant-wide.</p>
  </div>
</section>

<section class="section section--last">
  <div class="section__marker"><b>03</b><span>Rollout</span></div>
  <div class="section__body">
    <h2>Install free from Microsoft Marketplace, license when you're ready</h2>
    <p>A tenant admin installs it from Microsoft Marketplace at no cost, and the Free tier works immediately: every format viewable, BPMN, DMN and CMMN editable, up to 20 declared users. Paid tiers unlock draw.io, organization-wide process-model editing, the IFC/STEP viewers beyond 20 users, and support, via a license token you can manage yourself.</p>
  </div>
</section>

<section class="section section--plain section--band section--alt">
  <div class="section__body">
    <h2>Plans</h2>
    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">Plan</th>
            <th scope="col">Price</th>
            <th scope="col">Best for</th>
            <th scope="col">Includes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Free</td>
            <td>$0</td>
            <td>Small teams &amp; evaluation</td>
            <td>All formats view · BPMN, DMN &amp; CMMN edit · up to 20 declared users · community support</td>
          </tr>
          <tr>
            <td>Professional</td>
            <td>$490/yr</td>
            <td>Organizations standardizing on the viewers</td>
            <td>Everything in Free · draw.io &amp; org-wide process-model editing · IFC &amp; STEP beyond 20 users · email support (2 business days)</td>
          </tr>
          <tr>
            <td>Business</td>
            <td>$1,490/yr</td>
            <td>Multi-site &amp; support-sensitive teams</td>
            <td>Professional · priority support (1 business day) · multi-site configuration assistance</td>
          </tr>
          <tr>
            <td>Enterprise</td>
            <td>from $2,990/yr</td>
            <td>Procurement-led &amp; regulated buyers</td>
            <td>Business · invoice / PO handling · data-processing addendum on request · roadmap input</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="tag">Prices are per organization, per year, in CAD. Microsoft Marketplace installation is free; paid tiers are unlocked with a signed organization license token. BPMN, DMN &amp; CMMN view/edit and Mermaid view are never license-gated.</p>

    <h3>Want a walkthrough, or need to check a file type?</h3>
    <p>We're rolling ExtenView out on Microsoft Marketplace. Book a call for a live demo against your own libraries, or email us to ask whether a specific file type is supported.</p>

    <div class="note note--warning">
      <p class="note__label">Video pending</p>
      <p>A ~2-minute narrated walkthrough belongs here as a "Watch the demo" button, hosted on YouTube and embedded the same way the blog posts already embed video. Full brief: <code>docs/EvolveMarketing/extenview-demo-video-brief.md</code>.</p>
    </div>

    <div class="actions">
      <a class="button button--solid" href="/book/">Book a demo</a>
      <a class="button" href="mailto:{{ site.email }}?subject=ExtenView%20for%20SharePoint%2C%20early%20look">{{ site.email }}</a>
    </div>
  </div>
</section>
