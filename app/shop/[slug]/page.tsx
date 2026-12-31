import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/store";
import { StructuredData } from "@/components/structured-data";
import { RouteLink as Link } from "@/components/route-transition";
import { ArrowRight } from "lucide-react";
import { channelFrom, collectionHref, isBrowsable, productHref } from "@/lib/catalog";
import { getPublicCatalogue } from "@/lib/catalogue-server";
import { collections } from "@/lib/collections";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ channel?: string | string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = (await getPublicCatalogue()).find((item) => item.slug === slug);
  if (!product) return { title: "Product unavailable", robots: { index: false, follow: true } };
  const metadata = pageMetadata({
    path: productHref(product),
    title: `${product.name} in Mumbai`,
    description: `${product.summary} Browse retail and wholesale packs from Vishnu Mangoes in Mumbai and enquire on WhatsApp.`,
    image: product.images[0] ?? { src: "/images/vishnu-mangoes-logo.webp", alt: "Vishnu Mangoes logo", width: 256, height: 256 },
  });
  return isBrowsable(product) ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const products = await getPublicCatalogue();
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const { channel } = await searchParams;
  const initialChannel = channelFrom(typeof channel === "string" ? channel : undefined);
  const categoryPath = collectionHref(product.category);
  const related = products.filter((item) => item.id !== product.id && item.category === product.category && isBrowsable(item)).slice(0, 4);
  return <>
    <StructuredData data={breadcrumbs([
      { path: "/", label: "Home" },
      { path: "/shop", label: "Shop" },
      { path: categoryPath, label: collections[product.category].label },
      { path: productHref(product), label: product.name },
    ])} />
    <ProductDetail key={`${product.id}-${initialChannel}`} product={product} initialChannel={initialChannel} />
    {related.length > 0 && <section className="wrap related-products" aria-labelledby="related-products-heading">
      <h2 id="related-products-heading">{product.category === "mangoes" ? "Compare more mango varieties" : "Explore more fruit"}</h2>
      <ul className="related-product-links">
        {related.map((item) => <li key={item.id}>
          <Link className="text-link" href={productHref(item, initialChannel)}>{item.name}</Link>
        </li>)}
      </ul>
      <Link className="button button-outline" href={`${categoryPath}${initialChannel === "wholesale" ? "?channel=wholesale" : ""}`}>
        {product.category === "mangoes" ? "Browse all mangoes" : "Browse other fruit"} <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </section>}
  </>;
}
