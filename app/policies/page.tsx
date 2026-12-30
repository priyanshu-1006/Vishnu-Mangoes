import type { Metadata } from "next";
import { RouteLink as Link } from "@/components/route-transition";

export const metadata: Metadata = {
  title: "Policies",
  description: "Preview status for the Vishnu Mangoes storefront policies.",
};

export default function PoliciesPage() {
  return (
    <section className="wrap section prose-page">
      <span className="eyebrow">Client preview</span>
      <h1>Policies</h1>
      <p>Published privacy, shipping, replacement and return policies are pending business approval before launch.</p>
      <p>The demo cart stores sample selections in your browser. This preview has no checkout or payment form.</p>
      <Link className="text-link" href="/shop">Back to the demo catalogue</Link>
    </section>
  );
}
