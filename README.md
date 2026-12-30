# Vishnu Mangoes

A client-review storefront for a Ratnagiri and Devgadh Alphonso mango specialist. Visitors can browse example retail boxes and wholesale cartons, search mango varieties, use a local demo cart and explore the owner’s fruit and packing gallery.

The sun or moon button in the header switches between the evening and daylight homepages. Your choice is saved in the browser. A mango-tree animation marks navigation between storefront pages.

## Run locally

Use Node.js 20.9 or newer and npm. Run these commands from this directory.

```bash
npm ci
npm run dev
```

Open [the local storefront](http://localhost:3000). For a production build served locally, use `npm run build` followed by `npm run start`.

## Verify the preview

```bash
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The Playwright suite starts the production server on loopback port 3190. Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use an installed Chrome, or set `TEST_BASE_URL` to test a storefront you already started. `npm run test:visual` regenerates the review images in `docs/screenshots`.

Run three isolated mobile benchmarks per theme against the production build with `npm test -- --workers=1 --repeat-each=3 --grep "mobile first-load"`.

## Edit products, media and design

- `lib/catalog.ts` contains the typed sample products, prices in paise, fruit search terms, retail and wholesale variants, and image references.
- `lib/site.ts` contains the brand and owner-provided positioning. `lib/gallery.ts` maps the owner’s photography and video clips.
- `app/globals.css` defines the evergreen, ivory, cream and mango-gold tokens, locally served Fraunces and Manrope fonts, layout, focus styles and responsive rules.
- `components/brand.tsx` renders the supplied logo across the site. The matching browser icon is in `app/icon.png`.
- `public/images` contains optimized photographs and hero layers. `public/videos` holds silent copies of the selected owner videos, with descriptions in the gallery. The original handoff and media remain in their original folders.

## Demo boundaries

P0 requires no environment variables or database. The browser stores only sample variant IDs and quantities. The demo catalogue is marked throughout the shopping flow, and the preview supplies no order submission, messaging, payment, analytics or customer-data collection. Search engines receive a preview indexing restriction. Business details and production services require approval before launch.

- [Asset inventory and generation prompts](docs/asset-manifest.md)
- [Launch checklist and desktop integration boundary](docs/launch-checklist.md)
- [Visual and functional verification](docs/qa.md)
