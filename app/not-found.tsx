import { RouteLink as Link } from "@/components/route-transition";

export default function NotFound() {
  return (
    <section className="wrap section prose-page">
      <h1>Page not found</h1>
      <p>This address does not match a page in the Vishnu Mangoes catalogue.</p>
      <Link className="button button-primary" href="/shop">Explore the shop</Link>
    </section>
  );
}
