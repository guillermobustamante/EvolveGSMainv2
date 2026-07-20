---
layout: base.njk
title: Book time
heroTitle: "Book <em>time.</em>"
description: "Book a consulting session with Evolve Global Solutions: discovery, SharePoint assessment, or PLM integration scoping."
lead: Pick a slot that suits you. You'll get a Teams invite straight away, with no account, no password, and no waiting on an email reply.
spec:
  - label: Discovery
    value: 30 minutes
    note: free, to scope the problem
  - label: Assessment
    value: 60 minutes
    note: SharePoint / M365 review
  - label: Scoping
    value: 60 minutes
    note: PLM or migration planning
---

<!-- ==========================================================
     This page replaces the old Wix Members Area / Log In.

     SETUP (one-time, in Microsoft 365):
       1. Go to https://outlook.office.com/bookings
       2. Create a booking calendar for Evolve Global Solutions.
       3. Add your services (durations above are a starting point —
          change them here and in Bookings so they stay in step).
       4. Turn ON "Add online meeting" so every booking gets a Teams link.
       5. Set buffer time and your real working hours.
       6. Booking page > Share > copy the public link.
       7. Paste it into src/_data/site.json > bookingUrl.

     The whole site reads bookingUrl from that one field, so every
     button across every page updates at once.
     ========================================================== -->

<section class="section section--plain section--band section--alt">
  <div class="section__body">
    <h2>Pick a time</h2>

    <div class="actions">
      <a class="button button--solid" href="{{ site.bookingUrl }}">Open the booking calendar</a>
      <a class="button" href="mailto:{{ site.email }}?subject={{ site.emailSubject | urlencode }}">Email instead</a>
    </div>

    <h3>What to expect</h3>
    <ul>
      <li>You'll get a Microsoft Teams link in the calendar invite automatically.</li>
      <li>Bring the problem, not a spec. Discovery calls work best when they start with what hurts.</li>
      <li>Prefer email? <a href="mailto:{{ site.email }}?subject={{ site.emailSubject | urlencode }}">{{ site.email }}</a> or {{ site.phone }}.</li>
    </ul>
  </div>
</section>
