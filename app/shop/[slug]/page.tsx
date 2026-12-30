import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/store";
import { channelFrom, getProduct, products } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ channel?: string | string[] }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: product.name, description: `${product.summary} Explore sample retail and wholesale packs in the demo catalogue.` } : { title: "Mango variety unavailable" };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const { channel } = await searchParams;
  const initialChannel = channelFrom(typeof channel === "string" ? channel : undefined);
  return <ProductDetail key={`${product.id}-${initialChannel}`} product={product} initialChannel={initialChannel} />;
}
