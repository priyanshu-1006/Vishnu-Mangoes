import type { Metadata } from "next";
import { RouteLink as Link } from "@/components/route-transition";
import { ArrowRight, Package, ShoppingBag } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact and enquiries",
  description: "Preview retail fruit, gifting and wholesale enquiry options for Vishnu Mangoes.",
};

const interests = [
  { id: "retail", name: "Retail enquiry", summary: "Fruit for home, personal orders or gifting.", shop: "/shop", Icon: ShoppingBag },
  { id: "wholesale", name: "Wholesale enquiry", summary: "Fruit for retailers, events or other bulk requirements.", shop: "/shop?channel=wholesale", Icon: Package },
] as const;

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ interest?: string | string[] }> }) {
  const { interest } = await searchParams;
  const selected = interests.find((item) => item.id === interest);
  return (
    <>
      <section className="page-banner"><div className="wrap"><span className="eyebrow">Demo catalogue</span><h1>Contact and enquiries</h1><p>Explore retail and wholesale enquiry options for mangoes and other seasonal fruit.</p></div></section>
      <section className="wrap section contact-page">
        <div className="demo-notice">
          <h2>{selected ? `${selected.name} preview` : "Enquiry preview"}</h2>
          <p>{selected && `${selected.summary} `}Verified contact details are pending. This preview does not collect or submit enquiries.</p>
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
