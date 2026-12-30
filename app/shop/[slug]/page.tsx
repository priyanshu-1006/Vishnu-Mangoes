import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/store";
import { channelFrom } from "@/lib/catalog";
import { getPublicCatalogue } from "@/lib/catalogue-server";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ channel?: string | string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = (await getPublicCatalogue()).find((item) => item.slug === slug);
  return product ? { title: product.name, description: product.summary } : { title: "Product unavailable" };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const product = (await getPublicCatalogue()).find((item) => item.slug === slug);
  if (!product) notFound();
  const { channel } = await searchParams;
  const initialChannel = channelFrom(typeof channel === "string" ? channel : undefined);
  return <ProductDetail key={`${product.id}-${initialChannel}`} product={product} initialChannel={initialChannel} />;
}
