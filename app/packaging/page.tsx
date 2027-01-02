import { RouteLink as Link } from "@/components/route-transition";
import { ArrowRight } from "lucide-react";
import { Picture } from "@/components/photo";
import { alphonsoPackaging } from "@/lib/packaging-photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/packaging",
  title: "Retail & Wholesale Mango Packaging",
  description: "See Vishnu Mangoes’ Alphonso packaging photos, including open mango boxes, protective dividers and cartons for retail and wholesale orders in Mumbai.",
  image: alphonsoPackaging[0],
});

export default function PackagingPage() {
  return (
    <>
      <section className="page-banner"><div className="wrap"><span className="eyebrow">Vishnu Mangoes</span><h1>Packaging options</h1><p>Explore pack sizes and see photos of fruit packing shared by Vishnu Mangoes.</p></div></section>
      <section className="wrap section editorial-grid">
        <Picture className="editorial-photo packing-hero" photo={alphonsoPackaging[0]} sizes="(min-width: 820px) 47vw, 92vw" eager />
        <div>
          <h2>Choose a pack</h2>
          <p>Pack sizes are listed on each product page. Our team confirms current packing and quantities when you enquire on WhatsApp.</p>
          <div className="button-row"><Link className="button button-primary" href="/shop">Retail boxes <ArrowRight size={17} aria-hidden="true" /></Link><Link className="button button-outline" href="/shop?channel=wholesale">Wholesale cartons <ArrowRight size={17} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <section className="wrap section packing-showcase" aria-labelledby="alphonso-packing">
        <div className="section-heading"><div><h2 id="alphonso-packing">How we pack Alphonso</h2><p>See an open box, protective dividers and cartons prepared for handling.</p></div></div>
        <div className="packing-grid">
          {alphonsoPackaging.map((photo) => <figure key={photo.src}>
            <Picture photo={photo} sizes="(min-width: 900px) 24vw, 46vw" />
            <figcaption>{photo.caption}</figcaption>
          </figure>)}
        </div>
        <Link className="text-link" href="/blog/choose-an-alphonso-box">Read the Alphonso box guide <ArrowRight size={17} aria-hidden="true" /></Link>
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
