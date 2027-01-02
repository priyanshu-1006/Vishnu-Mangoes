import { RouteLink as Link } from "./route-transition";
import { owner, site } from "@/lib/site";
import { Brand } from "./brand";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>{site.position}</p>
          <p>{site.city}, {site.region}</p>
        </div>
        <nav aria-label="Shop links">
          <h2>Shop</h2>
          <Link href="/shop/mangoes">All mangoes</Link>
          <Link href="/shop/fruit">Other fruit</Link>
          <Link href="/shop?channel=wholesale">Bulk orders</Link>
        </nav>
        <nav aria-label="Brand links">
          <h2>Explore</h2>
          <Link href="/our-story">Our story</Link>
          <Link href={owner.path}>Meet the owner</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/packaging">Packaging options</Link>
          <Link href="/blog">Mango buying guides</Link>
          <Link href="/shop?channel=wholesale">Wholesale</Link>
        </nav>
        <nav aria-label="Help links">
          <h2>Help</h2>
          <Link href="/contact">Contact us</Link>
          <Link href="/cart">Your cart</Link>
          <Link href="/policies">Policies</Link>
        </nav>
      </div>
      <div className="wrap footer-bottom"><span>© {site.name}</span></div>
    </footer>
  );
}
