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
- [ ] Set up the hosted web service and its PostgreSQL database. The single-service Render Blueprint applies the schema during build and uses Neon for data storage. See the [deployment instructions](../README.md#deploy-manually-on-render-with-neon). Use a suitable production plan for the commercial launch, set the secrets, and verify database backups.
- [ ] Run a real enquiry from a phone to the official WhatsApp account with the owner’s approval. Match the reference in the admin panel, verify app and web handoff and retire the test enquiry as appropriate.
- [ ] Enable search indexing and set the approved canonical domain after publication approval.

## Supplier photographs

The Kerala Happus and Malavi Mango listings can launch with Photo pending. Add the supplier photos when they arrive and replace other reference photos with owner lot photos as they become available.

## Desktop order integration

The website records enquiries for owner review. With a separate approved integration, the existing desktop app can import records by their stable enquiry ID. Verify its schema, customer field mapping and fulfilment workflow before connecting it to live orders.
