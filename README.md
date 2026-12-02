# Mamba Tattoos — Next.js

Rebuild of the Mamba Tattoos site (Next.js App Router, TypeScript, zero UI libraries).

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before launch
1. **Domain** — set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` (drives canonical, sitemap, OG, JSON-LD).
2. **Real details** — edit `lib/content.ts`: phone, WhatsApp, address, hours, artist name/bio. Current values are the placeholders from the original site.
3. **Images** — the photos are temporary stock hot-linked from the original site. Drop real photos in `/public` and change the `src` values in `lib/content.ts` (then remove `remotePatterns` in `next.config.mjs`).
4. **Booking form** — `app/api/book/route.ts` validates and logs only. Wire email (Resend/Nodemailer) or a CRM/Sheets webhook where the TODO is.
5. **Reviews** — cards are placeholders. Once real Google reviews exist, add them and then add `aggregateRating` to `lib/schema.ts`.

## SEO / AEO included
- Metadata, canonical, Open Graph, Twitter cards, geo tags
- JSON-LD: `TattooParlor` (hours, address, services catalog, ReserveAction), `WebSite`, `FAQPage`
- Real `<details>` FAQ matching the FAQ schema (answer-first copy for AI answer engines)
- `sitemap.xml`, `robots.txt` (AI crawlers explicitly allowed), `public/llms.txt`
- Self-hosted fonts, AVIF/WebP via `next/image`, priority hero image, static prerender, minimal client JS
