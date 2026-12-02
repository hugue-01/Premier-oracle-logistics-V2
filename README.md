# Premier Oracle Logistics website

Next.js 15 (App Router), TypeScript and Tailwind CSS v4. The build plan is in [PLAN.md](PLAN.md); notes on the reference sites are in [references/](references).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # pricing and tracking unit tests
npm run lint
npm run build
```

Copy `.env.example` to `.env.local` to configure the services below. Everything works without them in development.

## Where things live

| What | File |
|---|---|
| Company name, phone, WhatsApp, email, address, hours | `src/lib/site.ts` (**placeholders**) |
| Customs clearing fees (RWAFFA 2026, transcribed from `assets/tariffs-rwaffa-2026.pdf`) | `src/data/tariffs/rwaffa-2026.ts` |
| Freight rates and USD→RWF rate | `src/data/freight-rates.ts` (**placeholders, shown as "indicative"**) |
| Pricing rules (fees, VAT, chargeable weight) | `src/lib/pricing/` with tests |
| Service page content | `src/data/services.ts`, `src/data/service-pages.ts` |
| Metrics, client logos, testimonials (sections stay hidden while empty) | `src/data/company.ts` |
| Design tokens (colours, type scale, radius) | `src/app/globals.css` |
| Logo masters and icon export | `assets/brand/`, `node scripts/export-icons.mjs` |

## Form delivery

Quote, contact and booking requests are emailed through [Resend](https://resend.com).

1. Create a Resend account and verify the sending domain (for example `premieroracle.rw`).
2. Set `RESEND_API_KEY`, `MAIL_FROM` and `LEADS_TO` (comma-separated inboxes).

Without these, requests are written to the server log and visitors still see a success message, so set them before launch.

## Spam protection

Forms have a hidden honeypot field. For stronger protection, enable [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/):

1. Create a Turnstile widget for the site's domain.
2. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.

The check box then appears above each form's submit button and is verified on the server. Leave both empty to turn it off.

## Tracking

`/track` and `GET /api/track?id=PO-1,PO-2` read shipments through a provider in `src/lib/tracking/index.ts`.

- **Development:** sample shipments `PO-DEMO-1001` (sea, at the border) and `PO-DEMO-1002` (air, delivered), labelled "Sample shipment".
- **Production:** every lookup returns "not found" until a real source is connected. Set `TRACKING_DEMO=1` to show the samples on a staging site.

To connect real data, implement `TrackingProvider.find(id)` (see `src/lib/tracking/types.ts`) against your database, spreadsheet or transport management system, and return it from `provider()`. Add rate limiting (for example the Vercel Firewall) before exposing real shipment data.

## SEO

`sitemap.xml`, `robots.txt`, canonical URLs, a generated social share image (`src/app/opengraph-image.tsx`) and structured data (LocalBusiness, BreadcrumbList, FAQPage) are built in. Set the real domain in `src/lib/site.ts` (`url`) so all of these point to it.

## Before launch

- [ ] Real phone, WhatsApp, email, street address and hours in `src/lib/site.ts`, and the real domain in `url`
- [ ] Freight rate card and the current USD→RWF rate in `src/data/freight-rates.ts`; set `indicative: false` only once rates are firm
- [ ] Confirm transit times (home hero, FAQ, corridor map) and the service, mission and value copy
- [ ] Legal texts in `src/data/legal.ts` reviewed by Premier Oracle's legal adviser, then `LEGAL_REVIEWED = true`
- [ ] Resend keys set, and a test request received in the inbox
- [ ] Turnstile keys set for the live domain
- [ ] Tracking connected to real data, or the "Track" links hidden until it is
- [ ] Real metrics, client logos and testimonials in `src/data/company.ts` (optional; sections stay hidden while empty)
- [ ] Real photos, if wanted (the site currently uses no stock imagery)
