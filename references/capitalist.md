# Reference: Capitalist Supply & Logistic (capitalist.rw)

Reviewed 2026-12-02 in a rendered browser (the site is client-rendered; plain fetch returns nothing).
Notes describe structure and patterns in our own words. Their rates below are **competitor market
benchmarks only**, never Premier Oracle prices.

**What they are:** Kigali + Changsha (China) company: China/Asia → East Africa → Kigali sourcing,
consolidation, sea/air/land freight, customs, last-mile. Closest competitor to our positioning.

## Visual system (observed)
- Font: Poppins everywhere. Royal blue `#1761B1` primary buttons, deep maroon `#600000` tracking
  button, navy (`brand-navy`) CTA band + footer, very light blue sections `#F7FAFF` / `#FBFCFE`,
  WhatsApp green `#25D366` floating button.
- Hero: huge stacked 4-line headline, last line in brand blue.

## Global chrome
- **Header:** logo + wordmark · Services ▾ (anchors to the 5 services) · Products · Pricing · Blog ·
  Careers · About · Contact · Log in · **Ship now** (primary). Sticky, white 95% with blur.
- **Floating WhatsApp** button, prefilled greeting message.
- **Footer:** partner logo rows in groups: *International organisations · Air logistics partners
  (SalamAir, DHL, FedEx, Emirates) · Sea freight lines · Industry bodies & certificates* → brand blurb →
  Services · Company · Contact (email, phone, WhatsApp, address) → © + Privacy · Terms · Shipping policy.

## Home page: section order
1. **Hero:** eyebrow "global shipping & logistics" → 4-line headline → one-line sub → CTAs
   *Order products* (sourcing) + *Start shipping*. Right side: **world map with animated route lines**
   from origin ports (Beijing, Shanghai, Mumbai, Istanbul, Port Klang, Alexandria) to Kigali; a
   Sea / Air / Road legend chip. **Tracking-number bar** overlaps the bottom of the hero.
2. **Services** (`#services`): "Freight, warehouse, and clearance." 5 cards, each with its own anchor id:
   Ocean Freight (FCL/LCL from Asian ports) · Air Freight (priority & consolidated) · Land Transport
   (port/airport/warehouse → Rwanda & region) · Warehousing & Distribution (origin+destination,
   receiving, inspection, consolidation, controlled release) · Customs Clearance (declarations,
   documents, duties, release).
3. **Estimator** (`#quote`, `#ship-calculator`): mode tabs Sea / Air / Land, each with a subtitle
   (LCL+FCL published rates / per-kilo / road corridors). Sea has sub-toggle **CBM (LCL)** vs
   **Full Container (20'GP / 40'HQ)**. Inputs: volume (CBM) or weight (KG) + route dropdown
   ("CHINA → KIGALI", "Nansha Port → Mombasa Port"…). Buttons: Get Estimate · View rate table.
   Empty state copy: "no published routes yet, tell us volume and corridor".
4. **Published rate tables** (`#rates`): tabs Sea / Air / Land.
   - Sea FCL table columns: Port of loading · Port of discharge · 20' GP · 40' HQ · Transit · Onward delivery.
   - Groupage/LCL table: Route · Transit · Rate per CBM.
   - Air: Route · Transit · Rate per KG.
   - Land: Origin · Destination · 20' · 40' · Loose · Transit.
   - Footnote: rates indicative, subject to carrier availability, customs, insurance, cargo specs.
   - Rates are admin-managed (CMS-backed).
5. **"Goods we move every week"**: product cards from their sourcing catalogue.
6. **Blog teaser**: 3 posts (regulatory news, e.g. Rwanda FDA import licences; explainers like
   volumetric weight in air freight).
7. **About + "Where we operate"**: head offices (Kigali, Changsha), China warehouses
   (Guangzhou/Foshan sea+air, Yiwu sea, Wuhan air), China ports (Nansha, Ningbo, Shanghai, Qingdao).
8. **Navy CTA band "Ready to ship?"**: "no account needed" → Ship Product Now + Contact Sales.

### Competitor benchmark rates seen (USD, Dec 2026, indicative)
| Mode | Lane | Price | Transit |
|---|---|---|---|
| Sea FCL | Shanghai → Dar es Salaam | 20' 4,500 / 40' 6,000 | 26 d |
| Sea FCL | Nansha → Mombasa (onward Kigali) | 20' 4,250 / 40' 3,400 | 22 d |
| Sea LCL | China → Kigali | 208 / CBM | 45 d |
| Sea LCL | Nansha → Mombasa → Kigali | 95 / CBM | 40 d |
| Air | Shanghai → KGL | 8.50 / kg | 6 d |
| Air | Dubai → Addis Ababa | 6.90–11.75 / kg | 3–5 d |
| Road | Dar es Salaam → Kigali ICD | 20' 1,900 / 40' 2,750 / loose 95 | 5 d |
| Road | Mombasa → Kigali ICD | 20' 1,800 / 40' 2,600 / loose 90 | 4 d |
(Use only to sanity-check the scale of placeholder rates; label placeholders "indicative".)

## Inner pages
- **/about:** hero "from export port to Kigali" + 3 pillars (transparent pricing, real-time
  visibility, human support) → mission / vision / core value → "What we do" 4 blocks (international
  shipping with consolidation, last-mile, customs: declarations/classification/valuation/permits,
  product sourcing with origin inspection) → premises (Kigali & Changsha addresses, phones) →
  warehouse network + ports → **interactive port network map** (hover a port: city, role "Export
  origin/Final destination", UN/LOCODE e.g. CNSHA, INBOM, TRIST, MYPKG, EGALY, RWKGL) + stats
  (5 origin countries, transit 22–45 days) → 4 short testimonials (name initial, sector) → map +
  contact form (name, email, phone, subject, message) + hours.
- **/contact:** headline + 3-step strip (Request a quote → We consolidate → Customs & delivery) →
  details: office, phone, **separate WhatsApp number**, email, hours (Mon–Fri 08–18, Sat 09–13) →
  form with **subject dropdown** (Request a quote / Shipment tracking / Partnership / Careers / Other)
  and 500-char counter → map with "Get directions" → "Let's grow together" partner CTA.
- **/pricing:** same estimator + rate tables + "Need a custom quote?" → Contact sales.
- **/products:** sourcing catalogue: search, ~24 categories, cards "Pricing: On request" + **Add**
  (builds a sourcing request list). Paginated. The listings look like client requests, not curated
  stock, so the idea is good but their execution is thin.
- **/blog**, **/careers**, **/login** (customer accounts).

## Patterns to adopt for Premier Oracle
- **Route-map hero / corridor map** with origin ports → East African port → Kigali, mode legend.
- Tracking bar embedded in the hero.
- Estimator with mode tabs (Sea/Air/Road) + LCL-vs-FCL toggle + route dropdown; rate tables
  with the column sets above; "indicative" footnote. **Add a Customs tab** (our edge: the RWAFFA tariff).
- Every service has an anchor id; nav dropdown deep-links to it.
- "Where we operate": offices, origin warehouses, ports, with UN/LOCODEs on hover.
- Port lanes stats ("transit 22–45 days").
- Contact form subject dropdown + separate WhatsApp line + business hours + map directions.
- Footer partner rows grouped by type (carriers, sea lines, industry bodies such as RWAFFA, RRA).
- "No account needed" reassurance on CTAs.
- Blog/insights for SEO (regulatory updates, how-tos like volumetric weight, customs regimes IM4/T1).
- Optional sourcing "procure for me" request flow (Phase 2, if Premier Oracle does sourcing).

## Gaps we can beat
- Their rate tables often show "loading…"/"coming soon"; ours ship as static data, always present.
- No customs fee transparency; we publish the full RWAFFA schedule with a calculator.
- Product catalogue looks unmoderated; skip it or do a clean "Request sourcing" form instead.
