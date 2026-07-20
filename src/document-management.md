---
layout: base.njk
title: Document Management
heroTitle: "Document<br><em>approvals.</em>"
metaTitle: Easy Document Approval for SharePoint | Evolve Global Solutions
description: Document approvals made easy by leveraging SharePoint and Power Automate. A fully functioning free approval workflow, ready to be used by your users or industry.
lead: A no-fluff, no-overengineered serial approval workflow for SharePoint. It handles the notifications and documents every required approval in a SharePoint document library.
schemaType: Product
productName: SharePoint Document Approval Workflow
operatingSystem: SharePoint Online, Microsoft 365, Power Automate
offers:
  - name: You install it
    price: "0"
    currency: CAD
    billing: Free, self-install. Everything you need to install the list and workflow, plus source code and training material.
  - name: We install it
    price: "995"
    currency: CAD
    billing: One-time. Worry-free installation, instructor-led training, and first-year technical support.
  - name: We install it++
    price: "60"
    currency: CAD
    billing: Per month, 24-month minimum. Installation, training, ongoing support and updates.
faq:
  - q: Is the SharePoint document approval workflow really free?
    a: "Yes. The fully featured version is free to download and self-install in SharePoint Online, with no restrictions on the number of approvers or users. Paid plans exist only if you want us to install it for you ($995 one-time) or install it plus ongoing support and updates ($60/month, 24-month minimum)."
  - q: What do I need to run it?
    a: SharePoint Online and Power Automate, both included in Microsoft 365 plans E1, E3, E5 and others. There is nothing else to buy and no separate server to host.
  - q: What kind of approvals does it support?
    a: Serial (sequential) approvals with the ability to reassign or reject at any step. It tracks every approver, sends automatic reminders, supports manual one-click reminders, categorizes documents, and keeps an approver log including comments.
  - q: Where are the documents and approval records stored?
    a: Everything stays in your own SharePoint document library, under your existing Microsoft 365 permissions and governance. Evolve does not host or store your documents.
  - q: Can we get help installing or customizing it?
    a: Yes. Choose the "We install it" plan for a worry-free installation with training, or book a call to discuss a specific requirement.
spec:
  - label: Requires
    value: SharePoint Online
    note: Microsoft 365 E1, E3, E5 and others
  - label: Also requires
    value: Power Automate
    note: included in most M365 plans
  - label: Free tier
    value: Fully featured
    note: no restrictions on approvers or users
  - label: Approval type
    value: Serial
    note: with reassign and reject
---

<!-- Ported from https://www.evolvegs.com/approvals on 2026-07-15.
     Cuts / fixes applied:
       - Literal placeholder "............." mid-sentence removed.
       - Typo "SharePoin Online" -> "SharePoint Online".
       - Stray "**" markup around the requirements heading removed.
       - "Get it free below" x2 -> a single real CTA.
     PRICING IS REAL COMMERCIAL CONTENT — carried over exactly:
       $0 self-install / $995 we install / $60 per month (24-month minimum).
     TODO: the old "Buy Now" buttons pointed back at this same page — they never
     went anywhere. Decide where they should actually go (Bookings? Stripe?
     invoice by email?) before launch. -->

<section class="section section--plain section--band section--dark">
  <div class="section__body">
    <h2>Document approval made easy</h2>

    <p>Just upload your document, add the approvers, and click the button to start the approvals.</p>

    <h3>Features</h3>
    <ul>
      <li>Serial approvals</li>
      <li>Ability to track approvers</li>
      <li>Automatic reminders</li>
      <li>Manual email reminders at the click of a button</li>
      <li>Document categorization</li>
      <li>Approver logs, including comments</li>
      <li>Ability to reject or reassign documents as an approver</li>
    </ul>

    <div class="note">
      <p class="note__label">Requirements</p>
      <p>SharePoint Online and Power Automate. That's it, and both are available in Microsoft 365 plans E1, E3, E5 and others.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="section__marker"><b>01</b><span>Step</span></div>
  <div class="section__body">
    <h2>Install it</h2>
    <p>Select a plan and schedule the installation. There is a fully featured free version you can download and install in SharePoint Online yourself. Need help with the installation? <a href="/book/">Let us know</a>.</p>
  </div>
</section>

<section class="section">
  <div class="section__marker"><b>02</b><span>Step</span></div>
  <div class="section__body">
    <h2>Watch the training</h2>
    <p>While it is very easy to use, there is pre-recorded training you can use to get up to speed and train others.</p>
  </div>
</section>

<section class="section section--last">
  <div class="section__marker"><b>03</b><span>Step</span></div>
  <div class="section__body">
    <h2>Use it</h2>
    <p>It has no restrictions. You can use it for however many approvers or users you may have.</p>
  </div>
</section>

<section class="section section--plain section--band section--alt">
  <div class="section__body">
    <h2>Got questions?</h2>
    <p>There's a fully featured free version you can install yourself, and we can install and support it for you if you'd rather not. Tell us what you need and we'll point you at the right option.</p>

    <div class="actions">
      <a class="button button--solid" href="/book/">Book time with us</a>
      <a class="button" href="mailto:{{ site.email }}?subject=I%20got%20questions%20about%20document%20approvals">{{ site.email }}</a>
    </div>
  </div>
</section>
