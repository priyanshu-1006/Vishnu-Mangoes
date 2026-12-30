import type { MetadataRoute } from "next";
import { readCatalogue } from "@/lib/catalogue-server";
import { databaseOrNull } from "@/lib/database";
import { owner, siteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await readCatalogue(databaseOrNull());
  const pages = ["/", "/shop", "/our-story", "/gallery", "/packaging", "/contact", "/policies"];
  return [
    ...pages.map((path) => ({ url: siteUrl(path) })),
    { url: siteUrl(owner.path), images: [siteUrl(owner.photo.src)] },
    ...entries.filter(({ product }) => product.active && product.variants.some(({ active }) => active)).map(({ product }) => ({
      url: siteUrl(`/shop/${product.slug}`),
      images: product.images[0] ? [siteUrl(product.images[0].src)] : undefined,
    })),
  ];
}
