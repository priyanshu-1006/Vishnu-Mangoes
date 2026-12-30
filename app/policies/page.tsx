import { RouteLink as Link } from "@/components/route-transition";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/policies",
  title: "Policies",
  description: "How Vishnu Mangoes handles website enquiries, prices and delivery details.",
});

export default function PoliciesPage() {
  return (
    <section className="wrap section prose-page">
      <span className="eyebrow">Vishnu Mangoes</span>
      <h1>Policies</h1>
      <h2>Website enquiries</h2>
      <p>Your cart stays in your browser until you continue to WhatsApp. At that point, we save your entered name, cart items, quantities and enquiry reference so the Vishnu Mangoes team can match the message in WhatsApp. The site doesn’t ask for payment details or a delivery address.</p>
      <h2>Prices and delivery</h2>
      <p>The team confirms availability, final pricing, delivery and any replacement terms with you on WhatsApp before you agree to an order.</p>
      <Link className="text-link" href="/contact">Contact Vishnu Mangoes</Link>
    </section>
  );
}
