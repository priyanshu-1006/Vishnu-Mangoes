import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Picture } from "@/components/photo";
import { RouteLink as Link } from "@/components/route-transition";
import { StructuredData } from "@/components/structured-data";
import { guideHref, mangoGuides } from "@/lib/mango-guides";
import { breadcrumbs, organizationId, pageMetadata } from "@/lib/seo";
import { site, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return mangoGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = mangoGuides.find((item) => item.slug === slug);
  if (!guide) notFound();
  return pageMetadata({ path: guideHref(slug), title: guide.title, description: guide.description, image: guide.photo });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = mangoGuides.find((item) => item.slug === slug);
  if (!guide) notFound();
  const path = guideHref(slug);

  return (
    <>
      <StructuredData data={[
        breadcrumbs([{ path: "/", label: "Home" }, { path: "/blog", label: "Blog" }, { path, label: guide.title }]),
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: guide.title,
          description: guide.description,
          image: siteUrl(guide.photo.src),
          mainEntityOfPage: siteUrl(path),
          author: { "@type": "Organization", "@id": organizationId, name: site.name, url: siteUrl("/") },
          publisher: { "@id": organizationId },
        },
      ]} />
      <article>
        <header className="page-banner"><div className="wrap">
          <Link className="guide-back" href="/blog"><ArrowLeft size={16} aria-hidden="true" /> All mango guides</Link>
          <h1>{guide.title}</h1><p>{guide.description}</p>
        </div></header>
        <div className="wrap section editorial-grid guide-content">
          <Picture className="editorial-photo" photo={guide.photo} sizes="(min-width: 820px) 47vw, 92vw" eager />
          <div>
            {guide.sections.map(({ heading, body }) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
            {guide.source && <p className="photo-credit"><a href={guide.source.href}>{guide.source.label}</a></p>}
            <div className="button-row">{guide.links.map(({ href, label }) => <Link className="button button-outline" href={href} key={href}>{label} <ArrowRight size={17} aria-hidden="true" /></Link>)}</div>
          </div>
        </div>
      </article>
    </>
  );
}
