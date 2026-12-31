import { RouteLink as Link } from "@/components/route-transition";
import { StructuredData } from "@/components/structured-data";
import { ArrowRight, MessageCircle, Package, ShoppingBag } from "lucide-react";
import { site, siteUrl, whatsappLink } from "@/lib/site";
import { organizationId, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact & Wholesale Enquiries in Mumbai",
  description: "Contact Mumbai-based Vishnu Mangoes on +91 98921 42473 for Alphonso mangoes, seasonal fruit, retail orders and wholesale enquiries.",
});

const interests = [
  { id: "retail", name: "Retail enquiry", summary: "Fruit for home, personal orders or gifting.", shop: "/shop", Icon: ShoppingBag },
  { id: "wholesale", name: "Wholesale enquiry", summary: "Fruit for retailers, events or other bulk requirements.", shop: "/shop?channel=wholesale", Icon: Package },
] as const;

const contactPage = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Vishnu Mangoes",
  url: siteUrl("/contact"),
  mainEntity: { "@id": organizationId },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ interest?: string | string[] }> }) {
  const { interest } = await searchParams;
  const selected = interests.find((item) => item.id === interest);
  return (
    <>
      <StructuredData data={contactPage} />
      <section className="page-banner"><div className="wrap"><span className="eyebrow">Vishnu Mangoes</span><h1>Contact and enquiries</h1><p>Get help from our Mumbai team choosing fruit for your home, business or event.</p></div></section>
      <section className="wrap section contact-page">
        <div className="demo-notice">
          <h2>{selected ? selected.name : "Talk to us on WhatsApp"}</h2>
          <p>{selected && `${selected.summary} `}For an order enquiry, add your selections to the cart and continue from there.</p>
          <p>Vishnu Mangoes · {site.city}, {site.region}</p>
          <p>Official website <a className="text-link" href={siteUrl("/")}>{new URL(site.url).hostname}</a></p>
          <a className="text-link contact-whatsapp" href={whatsappLink()}><MessageCircle size={18} aria-hidden="true" /> {site.whatsappDisplay}</a>
        </div>
        <div className="enquiry-grid">
          {interests.map(({ id, Icon, name, summary, shop }) => (
            <article className="enquiry-card" key={id}>
              <Icon size={27} aria-hidden="true" />
              <h3>{name}</h3><p>{summary}</p>
              <Link className="text-link" href={shop}>{id === "retail" ? "Browse retail boxes" : "Browse wholesale cartons"} <ArrowRight size={17} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
