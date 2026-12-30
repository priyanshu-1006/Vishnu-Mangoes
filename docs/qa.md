# Storefront QA

## Client review screenshots

| Screen | Review images |
| --- | --- |
| Homepage, mobile | [320 px](screenshots/home-320.jpg), [390 px](screenshots/home-390.jpg) |
| Homepage, tablet and compact desktop | [768 px](screenshots/home-768.jpg), [1024 px](screenshots/home-1024.jpg) |
| Homepage, desktop | [1440 px](screenshots/home-1440.jpg), [1920 px](screenshots/home-1920.jpg) |
| Light homepage | [320 px](screenshots/home-light-320.jpg), [390 px](screenshots/home-light-390.jpg), [667 × 375 px landscape](screenshots/home-light-landscape-667.jpg), [1440 px](screenshots/home-light-1440.jpg) |
| Homepage, phone landscape | [667 × 375 px](screenshots/home-landscape-667.jpg) |
| Mango tree page transition | [390 px](screenshots/mango-page-loader-390.jpg) |
| Wholesale shop | [390 px](screenshots/shop-390.jpg), [1440 px](screenshots/shop-1440.jpg) |
| Alphonso product | [390 px](screenshots/product-390.jpg), [1440 px](screenshots/product-1440.jpg) |
| Narrow shopping screens | [Wholesale product at 320 px](screenshots/product-320.jpg), [Populated cart at 320 px](screenshots/cart-320.jpg) |
| Owner gallery | [390 px](screenshots/gallery-390.jpg), [1440 px](screenshots/gallery-1440.jpg) |

The Playwright suite renders the production build in Chrome with local web fonts. It checks viewport and component overflow, live hero copy and primary CTA placement, deferred images and the reduced-motion preference. The homepage follows the reference’s evergreen hero, gold CTAs, cream shortcuts, three featured varieties on desktop, editorial split and dark closing section. The supplied premium logo appears in the header and footer in both themes, with a matching browser icon. The gallery uses the owner’s media.

## Reflow and loading design

The earlier build let the mobile header spill past its content column. At 390 CSS px with enlarged text, the homepage and longer product name could cause horizontal page scroll. The new layout uses text-relative container breakpoints and flexible tracks for the header, filters, product actions, cart and footer. The landscape test also checks that the shop action is in view and the search dialog fits. [W3C reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow) · [MDN container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries).

The hero types “summer.” one character at a time in one short pass. The heading exposes its full text throughout. Reduced motion displays the complete headline and static placeholders immediately. Loading labels and layout-matched skeletons appear during real waits for the catalogue, product details, photos or cart. [MDN reduced-motion guidance](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) · [Next.js loading UI](https://nextjs.org/docs/app/api-reference/file-conventions/loading).

The evening homepage uses a layered mango-platter scene. The daylight homepage uses an inset photograph of a bright, crosshatched mango cheek, heavier type and front-loaded retail and wholesale links. Both use the shared catalogue and direct shoppers to the same products. Tests cover theme persistence, responsive image selection and the 4:3 photo frame. The light hero uses the full composition on mobile, including the lower edge of the sliced mango.

Internal page links, global search and browser history display the mango-tree transition. CSS animates the falling fruit and the decorative satisfaction gauge. The router renders the next page independently of the animation. Reduced motion uses a static loading card. [Next.js navigation events](https://nextjs.org/docs/app/api-reference/components/link#onnavigate).

## P0 acceptance

| Criteria | Verification |
| --- | --- |
| V01–V04 | Reviewed both homepage designs with distinct photography, including a genuine-alpha mango-platter layer in the evening hero. Typography and controls are live HTML. |
| R01 | Checked 280–1920 CSS px, including intervening breakpoints, phone landscape and the populated cart. Simulated 200% text at 320, 390, 768 and 1024 px across eight routes. |
| F01 | Exercised global search, direct search URLs, no-result recovery, filters, sorting, mobile navigation, product photo switching, retail and wholesale variants, cart quantity and subtotal changes, removal and persistence after reload. |
| F02 | Price ranges are optional and unpriced packs show Ask for price. Checkout saves a named enquiry with the current products and quantities before opening its WhatsApp message. |
| A01 | Checked keyboard navigation, dialog focus and restoration, Escape, semantic headings and labels, contrast rules and reduced motion. Axe runs WCAG 2 and 2.1 A/AA checks across nine routes, the search dialog and the daylight homepage. |
| P01 | Responsive WebP assets, intrinsic image dimensions, lazy loading for below-fold photography, and on-demand silent owner video. The mobile first-load snapshot below records timing under throttling. |
| T01 | ESLint, TypeScript, the production build and all 15 Playwright tests passed with the isolated PostgreSQL test database. The Render Blueprint passed schema validation. |
| D01 | The README, tokens in `app/globals.css`, photo manifest, review images and launch checklist cover the client handoff. |
| S01 / I01 | Owner sign-in, server-side availability validation and retry deduplication are verified locally. Production database setup and the first live WhatsApp test are covered in the [launch checklist](launch-checklist.md). |

## Checkout and admin

The integration test uses a separate PostgreSQL database and intercepts the WhatsApp destination. It prepares a mixed retail and wholesale cart, verifies the recipient and message, retries the same request and checks the single saved record. It also verifies owner sign-in, price ranges, featured placement, switching a product off, stale-cart rejection, deletion and sign-out. The owner panel was visually reviewed at 390 and 1440 px and checked for overflow down to 320 px.

## Mobile performance snapshot

Each theme measurement uses a fresh Chrome context at 390 CSS px and 2× device pixel ratio, with 150 ms simulated network latency, a 1.6 Mbps download limit, 4× CPU throttling and the cache disabled.

| Metric | Dark homepage | Light homepage |
| --- | --- | --- |
| Largest Contentful Paint | 1.28 s | 1.81 s |
| Load CLS | 0.000 | 0.016 |
| Mobile hero transfer | 43.9 KB for two layers | 31.6 KB |
| Desktop hero transfer | 598.0 KB for two layers | 110.7 KB |

Both homepages met the 2.5 s LCP and 0.1 CLS goals in this Chrome lab run. The dark mobile hero preloads both layers, and its mobile fruit WebP preserves the original alpha channel. Neither first load requested the other theme's hero or offscreen product photos. The tree and fruit sprites total 31.7 KB and load during navigation.

The previous gift-box-based design measured 1.78 s after its reflow improvements, compared with a 4.51 s baseline before optimization. Field INP and physical-device measurements remain pending.
