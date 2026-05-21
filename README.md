# Micromansions™ — Website

Marketing & lead-generation website for **Micromansions™** ("Infinite
Possibilities" / registered wordmark "Epitome of Wealth") — a Make-in-India
prefab home brand and sub-brand of **Farm Mansions™**.

Conversion-focused: every page drives to **Request a Quote**. Catalogue of 19
homes across an A · B · C · D · M typology, with indicative USD export pricing.

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** · **Motion** (animation)
- **Resend** for quote-request emails
- Fonts: **Fraunces** (display) + **Hanken Grotesk** (body)

## Run locally

```bash
npm install
cp .env.example .env.local   # optional — see Environment below
npm run dev                  # http://localhost:3000
```

```bash
npm run build && npm start   # production build
npm run lint                 # eslint
```

## Environment

All optional. Without `RESEND_API_KEY` the quote form still works and logs
leads to the server console, so nothing blocks in development.

| Variable | Purpose |
|----------|---------|
| `RESEND_API_KEY` | Sends quote-request emails via Resend |
| `QUOTE_TO` | Inbox for leads (default `Wealth@FarmMansions.in`) |
| `QUOTE_FROM` | Verified Resend sender |

## Project structure

```
app/                 routes — /, /homes, /homes/[slug], /micro-farms,
                     /process, /about, /contact, /api/quote
components/           UI — Header, Footer, Hero, ModelCard, QuoteForm, …
lib/
  site.ts            brand, contact details, trademark record, nav
  pricing.ts         USD_PER_SQFT + currency formatting  ← pricing lever
  catalog.ts         the 5 house types + 19 models       ← catalogue data
  content.ts         value props, use cases, process copy
public/
  brand/             logos (infinity mark, Farm Mansions crest)
  img/               renders, lifestyle & generated visuals
  plans/             floor-plan drawings
scripts/gen-visuals.py   regenerate Gemini visuals
docs/                pricing & sales strategy note
```

## Editing content

- **Prices** — `lib/pricing.ts` (`USD_PER_SQFT`). One lever; the whole site
  updates. Pricing is USD only.
- **Homes / models** — `lib/catalog.ts`.
- **Marketing copy** — `lib/content.ts` and the page files in `app/`.
- **Contact / trademark / nav** — `lib/site.ts`.

## Notes

- USD prices are **indicative** export prices (~$120/sq ft thesis). Confirm
  before launch — see `docs/pricing-and-sales-strategy.md`.
- The footer carries the trademark record (App. No. 7013210, Class 37).
- "Rasa" / "Rasa Estate" must never appear — the source brochure was rebranded
  to Micromansions™ / Farm Mansions™.
- Outbound links and the M-Type tier point to **farmmansions.in**; the planned
  domain-level redirect is DNS configuration, handled outside this codebase.
