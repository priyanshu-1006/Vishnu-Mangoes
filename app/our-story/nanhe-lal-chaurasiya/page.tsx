import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Picture } from "@/components/photo";
import { RouteLink as Link } from "@/components/route-transition";
import { StructuredData } from "@/components/structured-data";
import { breadcrumbs, organizationId, pageMetadata } from "@/lib/seo";
import { owner, site, siteUrl } from "@/lib/site";

const title = `${owner.name}, Owner of ${site.name}`;
const description = "Meet Nanhe Lal Chaurasiya, owner of Vishnu Mangoes in Mumbai, a retail and wholesale fruit business specialising in Ratnagiri and Devgad Alphonso mangoes.";

export const metadata = pageMetadata({ path: owner.path, title: owner.name, description, image: owner.photo, type: "profile" });

const trail = [
  { path: "/", label: "Home" },
  { path: "/our-story", label: "Our story" },
  { path: owner.path, label: owner.name },
];

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": siteUrl(`${owner.path}#profile`),
  url: siteUrl(owner.path),
  name: title,
  description,
  mainEntity: {
    "@type": "Person",
    "@id": siteUrl(`${owner.path}#person`),
    name: owner.name,
    description,
    url: siteUrl(owner.path),
    image: siteUrl(owner.photo.src),
    jobTitle: "Owner",
    worksFor: { "@id": organizationId, name: site.name, url: siteUrl("/") },
    sameAs: [owner.facebook],
  },
};

export default function OwnerPage() {
  return <>
    <StructuredData data={[profile, breadcrumbs(trail)]} />
    <section className="page-banner owner-banner">
      <div className="wrap">
        <Link className="owner-back text-link" href="/our-story"><ArrowLeft size={17} aria-hidden="true" /> Our story</Link>
        <h1>{owner.name}</h1>
        <p>Owner of Vishnu Mangoes · Mumbai, Maharashtra</p>
      </div>
    </section>
    <section className="wrap section owner-grid owner-profile" aria-labelledby="owner-business">
      <Picture className="owner-portrait" photo={owner.photo} sizes="(min-width: 820px) 420px, 88vw" eager />
      <div className="owner-copy">
        <h2 id="owner-business">About Vishnu Mangoes</h2>
        <p>{owner.name} owns Vishnu Mangoes, a Mumbai fruit business specialising in Ratnagiri and Devgad Alphonso mangoes.</p>
        <p>The shop offers mangoes and other fruit in retail and wholesale packs. Customers can browse the catalogue and send their selection to the Mumbai team on WhatsApp.</p>
        <div className="button-row">
          <a className="button button-primary" href={owner.facebook} rel="me">Find {owner.name} on Facebook <ArrowUpRight size={17} aria-hidden="true" /></a>
          <Link className="button button-outline" href="/contact">Contact Vishnu Mangoes</Link>
        </div>
      </div>
    </section>
  </>;
}
