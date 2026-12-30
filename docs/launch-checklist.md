# Launch checklist

## Confirmed for the client preview

- Brand name and the owner’s positioning as a Ratnagiri and Devgadh Alphonso mango specialist.
- Retail and wholesale buying paths, including an enquiry route for other seasonal fruit.
- Owner-supplied fruit and packing media for the client review gallery. Refer to the asset manifest for selections and demo artwork.

## P1 storefront approval

- [ ] Approve the legal/trading name, final wordmark, business story, verified address and contacts, and any social or WhatsApp links.
- [ ] Confirm the full seasonal fruit assortment, separate retail and wholesale offers, box/carton sizes, SKUs, real photography, availability, inventory and INR prices. Replace the demo catalogue and generated images with approved listings.
- [ ] Confirm service areas, fees, tax treatment, minimum quantities, delivery rules and operational handling. Approve privacy, shipping, cancellation, replacement and refund policies.
- [ ] Configure the approved ordering method. Add server-side quotes, availability and pricing validation, minimal guest data collection, and an idempotent order and confirmation flow. Verify checkout and staff handling end to end on a private environment.
- [ ] Build authenticated catalogue and order administration with server-enforced permissions, validation and audit records. Verify secrets, access, retention, retry behavior and duplicate prevention before going live.
- [ ] If online payments are approved, configure hosted checkout and verify provider webhooks and payment idempotency. Never log private customer or card data.
- [ ] Confirm domain ownership and hosting access. Set the verified canonical domain, sitemap and launch SEO metadata only with publication approval.

## P2 desktop order integration

- [ ] Inspect the actual desktop code, database schema, external IDs and import/export or sync capabilities.
- [ ] Agree how the two systems handle product IDs, duplicate imports, fulfilment status and invoices. Pilot a one-way import against approved test data before considering bidirectional sync.
- [ ] Verify authentication, field mapping, operational ownership and rollback before connection to real orders.
