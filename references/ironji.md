# Reference: Ironji (ironji.com/en)

Reviewed 2026-12-02 in a rendered browser. Notes describe structure and patterns in our own words,
for lookup while building Premier Oracle. Do not copy their copy, numbers, or testimonials.

**What they are:** Kigali on-demand trucking / domestic distribution platform (since 2018).
Domestic-only (30 districts), no international freight or customs. Strong B2B conversion UX.

## Visual system (observed)
- Font: Avenir (single family, all weights). Light, airy, lots of white.
- Accent: orange `#FF7F1F` for CTAs; near-black `#1C1C1C` dark bands; `#F8F8F8` alt sections;
  WhatsApp green on WhatsApp buttons only.
- Takeaway for us: one accent colour carrying every CTA works. Our equivalent = crimson red.

## Global chrome
- **Header:** logo · Services ▾ (3 services) · Track Shipment · Get Instant Quotation · Request Truck ·
  Company ▾ (About Us, Company Profile) · Contact Us · language switcher (EN). Hamburger on mobile.
- **Floating call button** on every page (we'll use WhatsApp + call).
- **Cookie banner** with Accept All / Necessary Only / Reject All / per-category toggle.
- **Footer (4 cols):** logo + tagline · Services · Company (About, Careers, Join as Driver, Blog) ·
  Support (Track Shipment, Contact, Verify a Document) · Contact (email, phone, Kigali) ·
  socials (FB, X, IG, LinkedIn) · © range · legal links (Privacy, Terms, Data Deletion, Cookies).

## Home page: section order
1. **Hero:** small eyebrow label → pain-point headline ("stop wasting time…") + speed promise
   (matched in 30 min) → one-line "we handle everything" sub → CTAs: primary *Request a Truck Now*,
   secondary *Track Shipment* → 3 inline proof chips (shipments count, GPS tracking, businesses trusted).
2. **Logo strip:** "trusted by leading brands" with client logos.
3. **How it works: 3 ways to book**, as 3 cards, each with a one-line description, an action button and a badge:
   - Online Form → "Get Instant Quote", badge *Instant response*
   - Call Us → tel link, badge *Available 24/7*
   - WhatsApp → wa.me with prefilled text, badge *Most popular*
4. **What happens after you book:** numbered 1-2-3 (Instant Confirmation → Get Matched → Track & Deliver).
5. **Why choose us:** 4 cards (Fast · Zero Hassle · Transparency · Reliable), each ending in a bold
   one-line guarantee (e.g. "No hidden fees ever").
6. **Single testimonial:** big quote, named person + role.
7. **CTA band "Ready to get started?"** with Quote / Call / WhatsApp.
8. **Supply-side CTA ("Own a Truck?"):** recruit drivers. *(Not relevant for us; skip.)*
9. **What we move:** 3 service cards, one tagged MOST POPULAR; each has 6 spec bullets
   (coverage, capacity, typical delivery time, booking lead time…) plus a per-service *Request Quote*
   linking to `/quote?service=<slug>` (preselects service).
10. **Real results:** 6 metric tiles, each = big number + label + context line
    (e.g. "<1 hour · average pickup · manufacturing client"). Mix of company-wide and per-client stats.
11. **"Need it fast?" quote teaser:** promise (quote in 60s) + 3 ticks (instant pricing, no hidden fees,
    book 24/7) + "no signup required".
12. **Final CTA band** repeating headline numbers.

## Inner pages
- **/quote ("Instant Quotation"):** NOT a price calculator. It's a lead form in titled card groups:
  Contact Information (name, email, phone with `+250 7XX XXX XXX` hint, business optional) ·
  Shipment Details (pickup district, delivery district) · Cargo Information (description, truck type
  dropdown with ~24 types and capacities). Turnstile "verify you are human". Clear Form + Get Quote.
  Promise: quote "within minutes".
- **/request-truck:** booking form: pickup/delivery district, date, time window
  (Morning 6–12 / Afternoon 12–18 / Evening 18–21 / Flexible), truck type, est. weight (t),
  cargo description, notes, then personal info. Two trust chips at top (<1 hour pickup, verified drivers).
- **/track ("Where's my package?"):** a single input for tracking number OR batch ID, Turnstile, tip that
  batch ID shows multiple shipments. Minimal, centred.
- **/services/<slug>:** eyebrow + title + one-paragraph summary → "Tailored solutions" paragraph →
  "What's included" 6 feature cards → "Key benefits" 6 tick bullets → closing CTA (Get a Quote,
  Email, Call number).
- **/company/about:** mission headline → 7 core values, each with a quoted motto + paragraph →
  "Powered by technology" tick list → client logos.
- **/company/profile:** downloadable PDF profile → mission / experience / focus → services list →
  4 stat tiles (1,000+ trucks, 10+ yrs, 24/7, 100% damage liability) → benefits (24/7, flexible
  scheduling, quick pickup, flexible payment terms, safety guarantee).
- **/contact:** two big cards (Call / Email) with action buttons → office address → "We serve all of
  Rwanda" → socials. *(No form, no map. We should do better: form + map + WhatsApp.)*

## Patterns to adopt for Premier Oracle
- Dual hero CTA (Quote primary, Track secondary) + proof chips under them.
- "3 ways to book" with badges + "what happens after you book" numbered steps.
- Per-service quote deep links `?service=` that preselect the calculator.
- Metric tiles with a context line under each number. Use real numbers only.
- Guarantee one-liners at the bottom of "why us" cards.
- Phone input format hint `+250 7XX XXX XXX`; bot protection (Turnstile) on forms.
- Tracking accepts a single ID or a batch ID.
- Downloadable company profile PDF (ask client if they have one).
- Repeated CTA bands; floating contact button; full legal footer + cookie consent.

## Gaps we can beat
- Their "instant quote" doesn't show a price; ours will (customs fees from the RWAFFA tariff, freight from our rate card).
- No international / customs content; that is our core.
- Contact page has no form or map.
