import type { MetadataRoute } from "next";
import { collectionHref, isBrowsable, productHref, type Category } from "@/lib/catalog";
import { readCatalogue } from "@/lib/catalogue-server";
import { databaseOrNull } from "@/lib/database";
import { guideHref, mangoGuides } from "@/lib/mango-guides";
import { owner, siteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await readCatalogue(databaseOrNull());
  const products = entries.map(({ product }) => product).filter(isBrowsable);
  const categories = new Set<Category>(products.map(({ category }) => category));
  const pages = ["/", "/shop", "/our-story", "/gallery", "/packaging", "/blog", "/contact", "/policies"];
  return [
    ...pages.map((path) => ({ url: siteUrl(path) })),
    ...mangoGuides.map(({ slug, photo }) => ({ url: siteUrl(guideHref(slug)), images: [siteUrl(photo.src)] })),
    ...Array.from(categories, (category) => ({ url: siteUrl(collectionHref(category)) })),
    { url: siteUrl(owner.path), images: [siteUrl(owner.photo.src)] },
    ...products.map((product) => ({
      url: siteUrl(productHref(product)),
      images: product.images[0] ? [siteUrl(product.images[0].src)] : undefined,
    })),
  ];
}
