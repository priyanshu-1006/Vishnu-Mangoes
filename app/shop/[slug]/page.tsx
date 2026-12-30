import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/store";
import { StructuredData } from "@/components/structured-data";
import { channelFrom } from "@/lib/catalog";
import { getPublicCatalogue } from "@/lib/catalogue-server";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ channel?: string | string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = (await getPublicCatalogue()).find((item) => item.slug === slug);
  if (!product) return { title: "Product unavailable", robots: { index: false, follow: true } };
  const metadata = pageMetadata({
    path: `/shop/${product.slug}`,
    title: `${product.name} in Mumbai`,
    description: `${product.summary} Browse retail and wholesale packs from Vishnu Mangoes in Mumbai and enquire on WhatsApp.`,
    image: product.images[0] ?? { src: "/images/vishnu-mangoes-logo.webp", alt: "Vishnu Mangoes logo", width: 256, height: 256 },
  });
  return product.active && product.variants.some(({ active }) => active) ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const product = (await getPublicCatalogue()).find((item) => item.slug === slug);
  if (!product) notFound();
  const { channel } = await searchParams;
  const initialChannel = channelFrom(typeof channel === "string" ? channel : undefined);
  return <>
    <StructuredData data={breadcrumbs([
      { path: "/", label: "Home" },
      { path: "/shop", label: "Shop" },
      { path: `/shop/${product.slug}`, label: product.name },
    ])} />
    <ProductDetail key={`${product.id}-${initialChannel}`} product={product} initialChannel={initialChannel} />
  </>;
}
