# Launch checklist

## Implemented and ready for owner review

- Bilingual fruit catalogue, distinct mango varieties, retail and wholesale packs, search, cart and both homepage themes.
- WhatsApp handoff to +91 98921 42473 with a unique reference, customer name and consolidated cart.
- Protected owner panel for availability, featured products, price ranges and order enquiries.
- Prices start at Ask for price. The owner can publish approved ranges independently for each pack.
- Local optimised, credited catalogue references and owner fruit and packaging media. Kerala Happus and Malavi Mango are waiting for supplier photos.

## Before public launch

- [ ] Confirm the packs and starting availability. Add approved price ranges through the owner panel when ready.
- [ ] Confirm delivery areas, fees, minimum quantities and replacement terms. Approve the privacy notice, enquiry retention and who can access order data.
- [ ] Use a Vercel plan that supports commercial sites. Attach the production PostgreSQL database, apply the schema, set production secrets and verify backups. The current `vercel.json` pauses automatic builds from `main` while the production environment is configured.
- [ ] Run a real enquiry from a phone to the official WhatsApp account with the owner’s approval. Match the reference in the admin panel, verify app and web handoff and retire the test enquiry as appropriate.
- [ ] Enable search indexing and set the approved canonical domain after publication approval.

## Supplier photographs

The Kerala Happus and Malavi Mango listings can launch with Photo pending. Add the supplier photos when they arrive and replace other reference photos with owner lot photos as they become available.

## Desktop order integration

The website records enquiries for owner review. With a separate approved integration, the existing desktop app can import records by their stable enquiry ID. Verify its schema, customer field mapping and fulfilment workflow before connecting it to live orders.
