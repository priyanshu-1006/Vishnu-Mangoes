import { ArrowRight } from "lucide-react";
import { Picture } from "@/components/photo";
import { RouteLink as Link } from "@/components/route-transition";
import { StructuredData } from "@/components/structured-data";
import { guideHref, mangoGuides } from "@/lib/mango-guides";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Mango Buying Guides for Mumbai",
  description: "Compare Ratnagiri and Devgad Alphonso, choose a mango carton or order Payri for aamras with guides from Vishnu Mangoes in Mumbai.",
});

export default function BlogPage() {
  return (
    <>
      <StructuredData data={breadcrumbs([{ path: "/", label: "Home" }, { path: "/blog", label: "Blog" }])} />
      <section className="page-banner"><div className="wrap">
        <span className="eyebrow">Vishnu Mangoes</span>
        <h1>Mango buying guides</h1>
        <p>Compare varieties, decide how many mangoes you need and see how Alphonso boxes are packed.</p>
      </div></section>
      <section className="wrap section product-grid" aria-label="Mango buying articles">
        {mangoGuides.map((guide) => (
          <article className="product-card guide-card" key={guide.slug}>
            <Picture className="card-image" photo={{ ...guide.photo, alt: "" }} sizes="(min-width: 960px) 30vw, (min-width: 640px) 45vw, 92vw" />
            <div className="card-copy">
              <h2>{guide.title}</h2><p>{guide.description}</p>
              <Link className="text-link" href={guideHref(guide.slug)}>Read the guide<span className="sr-only">: {guide.title}</span> <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
