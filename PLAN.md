# Premier Oracle Logistics: build plan (rev. 2, 2026-12-02)

Reference notes (lookups during the build): [references/ironji.md](references/ironji.md) ·
[references/capitalist.md](references/capitalist.md). Section tags like **[IR-3]** / **[CA-4]** point to
the numbered home-page sections in those files.

## 0. Facts that shape the build
- **Tariff PDF = RWAFFA 2026 customs-clearing agent tariff** (minimum fees + VAT, valid 1 Apr 2026 –
  31 Mar 2029). It covers clearing only. No freight rates. Freight needs Premier Oracle's own rate card;
  until then, placeholder rates flagged *indicative* (sanity-checked against the competitor
  benchmarks in capitalist.md, never copied as ours).
- RWAFFA's own office contacts in the PDF are not Premier Oracle's and won't be published as such.
- Workspace was empty; the logo source is the attached promotional badge → copy to `./assets/`.

## 1. Tech stack
Next.js 15 App Router + TypeScript · Tailwind v4 (`@theme` tokens) · Radix primitives · lucide-react ·
motion (reduced-motion aware) · react-hook-form + zod · Cloudflare Turnstile on forms **[Ironji]** ·
Resend for form email · Vitest for the pricing engine · Vercel. Rates and tariffs live as typed data
files, so a CMS isn't needed now (Capitalist's admin-managed rates often show "loading…"; ours are static
and always render).

## 2. Logo
Hand-redrawn SVG emblem (navy "P", red swoosh + arrowhead, navy globe), traced over a Pillow crop of
the badge. Variants: colour, white, mono navy, simplified favicon. `sharp` exports PNG icons, .ico, OG
image. Wordmark "PREMIER **ORACLE**" as live text.

## 3. Pricing engine & quote/rates experience
**Data**
- `data/tariffs/rwaffa-2026.ts`: categories A–E, typed items (amount, currency RWF/USD, basis,
  conditions such as FOB < USD 2,000, free first 10 continuation sheets, negotiable, "as per regulator").
- `data/freight-rates.ts`: Capitalist's table shapes **[CA-4]**:
  - Sea FCL: POL · POD · 20'GP · 40'HQ · transit · onward delivery
  - Sea LCL: route · transit · USD/CBM
  - Air: route · transit · USD/kg (chargeable weight = max(kg, CBM×167))
  - Road: origin · destination · 20' · 40' · loose · transit (Dar/Mombasa → Kigali via Rusumo/Gatuna)
  - Every row `indicative: true` until the real rate card arrives.
- `lib/pricing/`: pure functions + unit tests. Rules: Cat-A override in any regime, ≤5% discount
  only Cat-A > 20 containers/month, T1+IM4 bundle shown as a note (needs written agreement),
  VAT 18%, USD→RWF rate in config with its date.

**Estimator UI** (`/quote`, plus a compact version on the home page)
- Mode tabs **Sea · Air · Road · Customs** **[CA-3]** + an "All-in" view that adds freight and
  clearing together. Sea has an LCL/FCL toggle. Inputs: route dropdown, CBM/kg/containers, cargo
  category, FOB value, add-ons.
- Live itemised result with VAT and total, plus disclaimers.
- Then the lead step **[IR /quote]**, grouped cards:
  - Contact: name, email, phone with the `+250 7XX XXX XXX` hint, company (optional)
  - Shipment: origin, destination, mode, ready date
  - Cargo: description, weight/volume
- Turnstile, then submit. Result actions: **Book on WhatsApp** (quote prefilled) · Email me · Print/PDF.
- `?service=<slug>` deep links preselect the mode **[IR-9]**.

**Rates page** (`/rates`): tabs Sea / Air / Road / **Customs (RWAFFA)** with the column sets
above, searchable, every row has a "Calculate" button; footnote "indicative, subject to carrier
availability, customs, insurance, cargo specs" **[CA-4]**; custom-quote CTA at the bottom.

## 4. Site map
```
/                         Home
/services                 Overview (5 service cards, each with an anchor id) [CA-2]
/services/[slug]          freight-forwarding · air-sea-logistics · ground-transport ·
                          warehousing-distribution · customs-clearing
/quote                    Estimator + quote request
/book                     Booking form (pickup/date/time window) [IR /request-truck]
/rates                    Rate tables + RWAFFA customs tariff
/track                    Tracking (single ID or batch ID) [IR /track]
/corridors                Trade lanes & network [CA /about port map]
/about                    Story, mission/vision/values, network, profile PDF
/contact                  Form + WhatsApp + map
/insights (phase 2)       Blog for SEO: customs regimes, volumetric weight, regulatory news [CA-6]
/privacy /terms /cookies /shipping-policy
```
Door-to-door (from the badge) = a feature inside Ground Transport and Freight Forwarding.

## 5. Page layouts (with references)

**Global chrome**
- **Header** (sticky, white/95 with blur **[CA]**):
  - Logo
  - Services ▾ (anchors to the 5 services)
  - Rates
  - Track
  - Corridors
  - About
  - Contact
  - *Track* text button and red **Get Instant Quote** button
  - EN now (FR/RW-ready structure) **[IR]**
- **WhatsApp floating button** with page-specific prefill, plus a call button on mobile **[IR][CA]**.
- **Cookie consent** with Reject All / Necessary Only / Accept **[IR]**.
- **Footer:**
  - Partner rows grouped by type (carriers · sea lines · industry bodies: RWAFFA/RRA) **[CA]**
  - Columns: Services · Company · Support (Track, Rates, Contact) · Contact (phone, separate WhatsApp line, email, address, hours)
  - Socials
  - Legal row **[IR][CA]**

**Home**
1. **Hero** (navy):
   - eyebrow, headline "Logistics Solutions for a Connected World", sub "Your Cargo. Our Priority."
   - CTAs: **Get Instant Quote** (red) + **Track Shipment** (outline) **[IR-1]**
   - 3 proof chips: RWAFFA-tariff compliant · 24/7 WhatsApp · Kigali-based **[IR-1]**
   - Right side: animated route map, origins → Dar/Mombasa → Kigali, with a Sea/Air/Road legend **[CA-1]**
   - Tracking bar overlapping the hero's bottom edge **[CA-1]**
2. **Trust logo strip** (real partners/clients only) **[IR-2]**.
3. **5 services**: icon, promise, 3–4 spec bullets (coverage, typical transit, capacity), "Learn more" + "Quote" (`?service=`); one card tagged *Most requested* **[IR-9][CA-2]**.
4. **Estimator** (compact, Sea/Air/Road/Customs tabs) → `/quote` **[CA-3]**.
5. **Trade corridors**:
   - origin hubs (China, Dubai/UAE, India, Turkey, Europe) → Dar es Salaam / Mombasa → border posts Rusumo / Gatuna / Cyanika / Gisenyi → Kigali
   - regional EAC + DRC
   - port UN/LOCODEs on hover, transit-range stat **[CA about]**
   - Chain strip: Source → Consolidate → Ship → Clear → Deliver.
6. **3 ways to book** with badges: Online (*Instant response*) · Call (*Available 24/7*) · WhatsApp (*Most popular*) **[IR-3]**.
7. **What happens after you book**: 1 Confirmation → 2 Documents & customs → 3 Track & deliver **[IR-4]**.
8. **Why Premier Oracle**: 4 cards from the badge values (Safety First, On-Time, Transparent Pricing, Global Reach), each ending in a bold guarantee line **[IR-5]**.
9. **Results metrics**: tiles = number + label + context line; **real numbers only** **[IR-10]**.
10. **Testimonial(s)** (real only) **[IR-6]**.
11. **Industries**: FMCG/food, construction, automotive & motorcycles, horticulture export, retail, NGOs.
12. **FAQ** (FAQPage schema).
13. **Final CTA band** (navy with a red button): Quote / Call / WhatsApp, "no account needed" **[IR-12][CA-8]**.

**Service page template** **[IR /services]**
- eyebrow + title + summary
- "Tailored for you" paragraph
- What's included (6 cards)
- How it works (steps)
- For customs: documents required + regimes explained (IM4, IM5, T1, WH7) + related RWAFFA tariff lines
- Key benefits (6 ticks)
- FAQ
- CTA band (Quote preselected, Email, Call)

**Booking** `/book` **[IR /request-truck]**:
- pickup/delivery, date, time window (Morning / Afternoon / Evening / Flexible)
- mode/truck or container type, weight, cargo description, notes
- contact details, Turnstile

**Tracking** `/track` **[IR /track]**:
- centred input (tracking no. / B/L / batch ID), tip about batch IDs
- result: status card + vertical timeline: Booked → Picked up → Departed origin port → Arrived Dar/Mombasa → At border (Rusumo/Gatuna) → Customs clearance → Out for delivery → Delivered
- WhatsApp help link
- Data via the `/api/track` adapter (demo data now, real backend later)

**About** **[IR about][CA about]**:
- mission headline
- mission / vision / values (values with short mottos)
- "What we do" 4 blocks
- offices & network (warehouses, ports, border posts)
- stat tiles
- downloadable company profile PDF (if one exists)
- clients

**Contact** **[CA contact]**:
- 3-step strip (Request quote → We handle docs & freight → Cleared & delivered)
- details cards: call, WhatsApp, email, office, hours
- form with a subject dropdown (Quote / Tracking / Customs question / Partnership / Other), 500-char counter, Turnstile
- map + "Get directions"

## 6a. Current design system (rev. 4, Google Stitch redesign, 2026-12-03)

This replaces the typography and layout notes in §6 below; the palette is unchanged.

- **Fonts:** Alata for headings (one regular weight), Instrument Sans for text, Source Code Pro for tracking and reference numbers. Tokens live in `src/app/globals.css`; utilities are `font-display`, `font-title` and `font-mono`.
- **Scale:** display 52, h1 48, h2 36, h3 24, h4 20, body 17, small 14 (mobile h1 32, h2 28).
- **Colours:** palette as before, plus body text `#191B24`, secondary text `#444650`, borders `#E1E1EE` / `#C5C6D1`, tint `#EFF0FF`.
- **Shape:** 6px controls, 8px panels.
- **Layout:** inner pages open with a navy header band (`PageHeader band`); content uses white bordered panels on the light grey background; form steps are numbered panels. On the home page: a two-column hero with a photo, three-column service rows, cargo tiles beside a photo, and a boxed FAQ.
- **Corridor line (redesigned):** icon station nodes, dashed sea legs and solid road legs, duration pills on the line at large sizes, a filled destination node, and a progress mode with checks, a ringed current stop and dashed upcoming legs.
- **Photos:** real, openly licensed photos credited on the image; sources and licences are listed in `src/data/photos.ts`.

## 6. Design direction (rev. 3, frontend-design skill review)

**Subject:** a Kigali freight forwarder and customs agent. **Audience:** importers, traders, NGOs and
procurement managers moving goods from Asia, the Gulf and Europe into Rwanda. **Primary job:** get a price
(customs + freight) and start a booking. Secondary job: check where a shipment is.

**One bold thing: the corridor line.** Every shipment to Kigali follows the same physical sequence:
origin port → Dar es Salaam / Mombasa → border post (Rusumo, Gatuna…) → customs → door.
That route, drawn as a single red line with stations, is the site's signature:
- **Hero:** the line is the hero image, with real stations and transit days. It draws once on page load; this is the site's only ambient animation.
- **Process steps:** "What happens after you book" uses the line, because it really is a sequence.
- **Tracking:** the timeline is the same line, filled up to the current station.
- **Corridors page:** the line opens out into the map.

Everything else stays quiet: white space, navy type, hairline borders.

**Colour** (the brief's palette, kept strict):
| Name | Hex | Role |
|---|---|---|
| Harbour navy | #0B2562 | type, hero ground, primary brand |
| Night navy | #071A45 | footer, hero depth |
| Signal crimson | #D91E2A | the corridor line, primary CTA, active state, nothing else |
| White | #FFFFFF | page |
| Mist | #F8FAFC | alternate sections, input fills |
| Ink / Slate | #0B1B3F / #55637F | body / secondary text |

**Type:** one family, **Archivo** (variable), using its width axis as the personality.
- Display: Archivo at width 125 (expanded), weight 800, tight tracking. This echoes the wide "PREMIER ORACLE" wordmark, like stencilling on a container.
- Body and UI: Archivo at normal width, 400/500.
- Figures (prices, IDs, transit days): Archivo with `tabular-nums`. No monospace face.
- Scale (1.25 ratio): 61 / 49 / 39 / 31 / 25 / 20 / 16 / 13. Body 17px at line height 1.6, measure 60–72 characters.

**Layout:** a 12-column grid, left-aligned throughout (no centred marketing stacks). Section headings sit in the left 5 columns and content in the right 7, a ledger-like split that suits a document-heavy business. The hero runs full-bleed navy: headline top-left, corridor line across the bottom third, quote and track actions between them.
```
┌──────────────────────────────────────────────┐
│ Headline (expanded, 2 lines)    [Quote][Track]│
│ one-line sub                                  │
│                                               │
│ ●───────●────────●──────●──────●  Kigali     │
│ Shanghai  Dar es   Rusumo  Customs  Your door  │
│ 26 days   Salaam   1 day   1–2 days            │
└──────────────────────────────────────────────┘
 Section:  [heading col 1–5] [content col 6–12]
```

**Principles / bans** (avoiding generated-page defaults):
- No all-caps eyebrow labels. Headings stand alone; a small sentence-case lead-in only when it adds information.
- No identical card grids with shadows. Use bordered rows, ledger tables and dividers. Shadows only on things that float (menus, dialogs, the sticky quote bar).
- Numbered markers only on real sequences (booking steps, tracking stations).
- No "→" glued onto link text; no "A · B · C" meta strings. Use commas or line breaks.
- No single-word colour accents in headlines. The red "Our Priority!" stays only inside the brand lockup in the footer.
- Motion: the corridor draw on load, plus responses to user actions (menu open, tab switch, quote total updating). No scroll-triggered fade-ups.
- Radius by role: 4px inputs and buttons (precise, document-like), 8px panels, full round only on the WhatsApp button and status dots.

## 6b. Design tokens (implementation)
| Token | Hex | Use |
|---|---|---|
| navy-900 | #071A45 | footer, darkest bg |
| navy-800 | #0B2562 | primary brand, hero, headings |
| navy-700 | #0D2B7A | hover, links |
| navy-100 | #E6EBF5 | tinted panels, active tab |
| red-600 | #D91E2A | primary CTA, highlights, route lines |
| red-700 | #B3141F | CTA hover |
| white | #FFFFFF | cards |
| surface | #F8FAFC | alt sections |
| line | #E2E8F0 | borders |
| ink / muted | #0B1B3F / #55637F | body / secondary text |

The only colour outside the palette is WhatsApp green, on WhatsApp buttons only (both references do this).

**Restraint rules**
- Red covers ≤10% of any screen, with one red CTA per viewport.
- Sections alternate white and surface; navy appears only in the hero, the final CTA band and the footer.

**Type**
- Archivo 700/800 for headings (stacked multi-line hero headline **[CA-1]**), Inter for body, JetBrains Mono for prices and IDs.
- Scale 56/44/32/24/20/16/14.

**Buttons**
- 48px tall, 8px radius.
- Primary: red fill. Secondary: navy outline. On dark: white outline. Text link: navy with arrow.
- Focus ring: 2px red.

**Spacing**: 4pt grid, sections 96/64px, container 1240px, 16px mobile gutter. Radius 8/12/16. Navy-tinted soft shadows.

**Motif**: thin red swoosh arc from the logo, used as hero accent, divider and route lines.

## 7. Phases
0. Scaffold, tokens, assets, logo SVG + icons
1. Layout chrome (header, footer, WhatsApp, cookie consent), UI kit
2. Data + pricing engine + tests → `/quote`, `/rates`
3. Home
4. Service pages, `/corridors`, `/about`, `/contact`, `/book`
5. `/track` + API adapter, form emails, Turnstile
6. SEO/schema, performance (Lighthouse ≥95), mobile QA

## 8. Inputs needed from Premier Oracle (placeholders until supplied)
1. Freight rate card (sea FCL/LCL, air, road).
2. Phone, WhatsApp (separate line?), email, office address, hours.
3. Real metrics, client/partner logos, testimonials.
4. Origin network: China/Dubai offices or agents, warehouses, ports used.
5. Tracking data source.
6. Company profile PDF; languages (FR/RW?).
7. Does the company do product sourcing ("procure for me")? If yes, add a sourcing request flow **[CA /products]**.
