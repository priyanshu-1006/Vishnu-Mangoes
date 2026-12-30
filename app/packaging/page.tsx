import { RouteLink as Link } from "@/components/route-transition";
import { ArrowRight } from "lucide-react";
import { Picture } from "@/components/photo";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/packaging",
  title: "Retail & Wholesale Mango Packaging",
  description: "Compare illustrative retail mango boxes and wholesale cartons, and see owner-supplied packing photos.",
});

export default function PackagingPage() {
  return (
    <>
      <section className="page-banner"><div className="wrap"><span className="eyebrow">Vishnu Mangoes</span><h1>Packaging options</h1><p>Explore pack sizes and see photos of fruit packing shared by Vishnu Mangoes.</p></div></section>
      <section className="wrap section editorial-grid">
        <Picture className="editorial-photo" photo={{ src: "/images/story/packaging-detail.webp", small: "/images/story/packaging-detail-640.webp", alt: "Illustrative kraft mango box holding fruit in paper dividers" }} sizes="(min-width: 820px) 47vw, 92vw" eager />
        <div>
          <h2>Choose a pack</h2>
          <p>Pack sizes are listed on each product page. Our team confirms current packing and quantities when you enquire on WhatsApp.</p>
          <div className="button-row"><Link className="button button-primary" href="/shop">Retail boxes <ArrowRight size={17} aria-hidden="true" /></Link><Link className="button button-outline" href="/shop?channel=wholesale">Wholesale cartons <ArrowRight size={17} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <section className="wrap section editorial-grid editorial-secondary">
        <Picture className="editorial-photo owner-photo" photo={{ src: "/images/gallery/sleeved-mangoes.webp", small: "/images/gallery/sleeved-mangoes-640.webp", alt: "Owner photo of mangoes individually packed in yellow protective sleeves" }} width={1200} height={540} sizes="(min-width: 820px) 47vw, 92vw" />
        <div>
          <h2>A look at the packing</h2>
          <p>See protective sleeves, open boxes and stacked cartons in the owner’s photos and videos.</p>
          <Link className="text-link" href="/gallery">View the gallery <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
