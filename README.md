# Vishnu Mangoes

A retail and wholesale fruit storefront for a Ratnagiri and Devgadh Alphonso mango specialist. Shoppers choose packs, review their cart and enter a name. The site saves one order enquiry and opens WhatsApp at **+91 98921 42473** with the complete list and reference. The shopper sends the prepared message in WhatsApp.

## Run locally

Use Node.js 22 or newer and PostgreSQL. From the repository:

```bash
npm ci
cp .env.example .env.local
# Fill in the values in .env.local.
npm run db:setup
npm run dev
```

Open [the storefront](http://localhost:3000/) or [the owner panel](http://localhost:3000/admin). The catalogue can be browsed without a database connection string. Checkout and owner sign-in require PostgreSQL.

| Server variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string. Use a pooled, TLS-enabled connection for Vercel. |
| `ADMIN_PASSWORD` | Owner-only password, at least 16 characters. |
| `ADMIN_SESSION_SECRET` | Independent random secret, at least 32 characters. Generate it with a password manager. |

Keep these values in the environment or an ignored local file. Rotating either admin secret invalidates current admin sessions.

## Owner workflow

1. Open `/admin` and sign in.
2. In **Catalogue**, open a product to update its name, descriptions, retail or wholesale pack labels, per-pack availability, price range, and homepage featured status. Leave prices blank to show **Ask for price**. Fill in only **Price from** to set one price.
3. Save the product. Turn off **Available in shop** to pause it. Deleting removes it from the storefront while keeping historical enquiry lines intact.
4. Check **Order enquiries** for the shopper’s name, timestamp, reference and item details. Match its reference to the incoming WhatsApp message. A saved enquiry indicates that the site prepared the handoff. The shopper sends it separately in WhatsApp.

The website stores cart selections in the browser. Checkout stores the customer’s entered name and immutable item details in PostgreSQL. Delivery information and payment arrangements are handled in the chat.

## Publish on Vercel

1. Connect the repository to the approved Vercel project and attach an approved PostgreSQL database, such as Neon through Vercel Marketplace.
2. Configure the three environment variables per environment. Use a separate database for preview and production.
3. From a trusted machine with the intended `DATABASE_URL` set, run `npm run db:setup` before deploying. The schema script is additive and can be rerun.
4. Verify owner sign-in, database persistence and a test enquiry using the approved domain. Keep customer data private and agree a retention and backup policy before advertising the site. Search indexing is disabled pending launch approval.

## Verify changes

```bash
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Playwright starts the production server on loopback port 3190. Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use installed Chrome. For the admin and checkout integration test, set `DATABASE_URL` and `TEST_DATABASE_URL` to the same isolated loopback database with a name ending in `_test`. Run its schema setup and set `TEST_ADMIN_PASSWORD` to that server’s `ADMIN_PASSWORD`. The test intercepts WhatsApp and removes its test records.

- [Image inventory and licences](docs/asset-manifest.md)
- [Launch checklist](docs/launch-checklist.md)
- [Visual and functional verification](docs/qa.md)
