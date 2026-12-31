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
| `DATABASE_URL` | PostgreSQL connection string. Use a pooled, TLS-enabled connection for hosted deployments. |
| `ADMIN_PASSWORD` | Owner-only password, at least 16 characters. |
| `ADMIN_SESSION_SECRET` | Independent random secret, at least 32 characters. Generate it with a password manager. |

Keep these values in the environment or an ignored local file. Rotating either admin secret invalidates current admin sessions.

## Owner workflow

1. Open `/admin` and sign in.
2. In **Catalogue**, open a product to update its name, descriptions, retail or wholesale pack labels, per-pack availability, price range, and homepage featured status. Leave prices blank to show **Ask for price**. Fill in only **Price from** to set one price.
3. Save the product. Turn off **Available in shop** to pause it. Deleting removes it from the storefront while keeping historical enquiry lines intact.
4. Check **Order enquiries** for the shopper’s name, timestamp, reference and item details. Match its reference to the incoming WhatsApp message. A saved enquiry indicates that the site prepared the handoff. The shopper sends it separately in WhatsApp.

The website stores cart selections in the browser. Checkout stores the customer’s entered name and immutable item details in PostgreSQL. Delivery information and payment arrangements are handled in the chat.

## Deploy manually on Render with Neon

Deploy the website and API together as one Render Node Web Service. [Render Next.js guide](https://render.com/docs/deploy-nextjs)

1. Create a project on [Neon Free](https://neon.com/) and copy its **pooled** PostgreSQL connection string from **Connect**, keeping the TLS settings in the URL. Select Singapore if available to keep the database near the web service.
2. In [Render](https://dashboard.render.com/), choose **New → Blueprint**, connect `priyanshu-1006/Vishnu-Mangoes`, and select `main`. The root `render.yaml` defines one Free Node 24 web service in Singapore.
3. In the Blueprint setup, provide `DATABASE_URL` and a private `ADMIN_PASSWORD` of at least 16 characters. Render generates `ADMIN_SESSION_SECRET`. The build installs dependencies, applies the additive PostgreSQL schema, and builds Next.js.
4. Open the assigned `onrender.com` URL. Sign in at `/admin`, check the catalogue, and verify that a test cart saves an enquiry before WhatsApp opens.

If you create a **Web Service** manually instead of importing the Blueprint, copy its build command, start command and health check from `render.yaml`. Use the Free compute plan and enter all three secrets in the service's Environment tab.

Render Free is intended for previews and testing. The web service sleeps after 15 minutes without traffic and can take about a minute to start. This setup keeps enquiries in Neon across service restarts. Render's own Free Postgres expires after 30 days. [Render Free limits](https://render.com/docs/free) · [Neon Free limits](https://neon.com/docs/introduction/plans)

## Publish commercially on Vercel

Vercel can run the same app with its serverless Next.js runtime. Commercial hosting needs an eligible Vercel plan. Git-triggered deployments from `main` are paused in `vercel.json`, so a Render release push cannot change the Vercel site. [Vercel plan terms](https://vercel.com/legal/terms)

1. Connect the repository to the Vercel project and attach PostgreSQL, such as Neon through Vercel Marketplace.
2. Configure the three environment variables per environment. Use a separate database for preview and production.
3. From a trusted machine with the intended `DATABASE_URL` set, run `npm run db:setup` before deploying. The schema script is additive and can be rerun.
4. Deploy manually, then verify owner sign-in, database persistence and a test enquiry on the deployed domain.

## Verify changes

```bash
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Playwright starts the production server on loopback port 3190. Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use installed Chrome. For the admin and checkout integration test, set `DATABASE_URL` and `TEST_DATABASE_URL` to the same isolated loopback database with a name ending in `_test`. Run its schema setup and set `TEST_ADMIN_PASSWORD` to that server’s `ADMIN_PASSWORD`. The test intercepts WhatsApp and removes its test records.

## Google Search Console

The live storefront and sitemap use `https://www.vishnumangoes.in` as the canonical domain. Product availability updates refresh the sitemap. The cart and admin pages carry a `noindex` directive.

The main catalogue links to `/shop/mangoes` and `/shop/fruit`. Both collections render product links in their initial HTML and appear in the sitemap when they have listed products. Older `?category=` URLs point to the matching collection through their canonical tag. Internal search, sort and variety views carry `noindex` to keep the public catalogue URLs as the search destinations. [Google's ecommerce structure guide](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure)

1. Verify `vishnumangoes.in` as a **Domain** property in [Google Search Console](https://search.google.com/search-console) with the DNS record Google provides. For a **URL prefix** property at `https://www.vishnumangoes.in/`, the HTML tag option can use the token from its `content` attribute in Render's `GOOGLE_SITE_VERIFICATION` environment variable. Redeploy after adding the token.
2. In **Sitemaps**, submit `https://www.vishnumangoes.in/sitemap.xml` for the Domain property, or `sitemap.xml` when Search Console pre-fills the exact `www` URL prefix.
3. Use **URL inspection** to request indexing for the home page, `/shop` and `/our-story/nanhe-lal-chaurasiya`. Check the indexing report after Google has crawled the updated pages.

- [Image inventory and licences](docs/asset-manifest.md)
- [Launch checklist](docs/launch-checklist.md)
- [Visual and functional verification](docs/qa.md)
