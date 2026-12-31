import { Suspense } from "react";
import { CatalogueSkeleton } from "@/components/skeleton";
import { ShopCatalogue } from "@/components/store";
import { StructuredData } from "@/components/structured-data";
import { availableVariants, categoryFrom, collectionHref, isBrowsable, productHref, type Category } from "@/lib/catalog";
import { getPublicCatalogue } from "@/lib/catalogue-server";
import { collections } from "@/lib/collections";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { CatalogueBanner } from "./catalogue-banner";

export type ShopPageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function shopMetadata(searchParams: ShopPageProps["searchParams"], collection?: Category) {
  const params = await searchParams;
  const category = collection ?? categoryFrom(params.category);
  const details = category && collections[category];
  const metadata = pageMetadata({
    path: collectionHref(category),
    title: details ? details.title : "Buy Mangoes & Fruit in Mumbai",
    description: details ? details.description : "Shop Ratnagiri and Devgad Alphonso mangoes, Kesar, Langra, Dashehari and seasonal fruit from Vishnu Mangoes in Mumbai. Explore retail and wholesale packs.",
  });
  const filtered = Boolean(params.q || params.variety || params.sort);
  const empty = category && !(await getPublicCatalogue()).some((product) => product.category === category && isBrowsable(product));
  return filtered || empty ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}

async function Catalogue({ collection, searchParams }: ShopPageProps & { collection?: Category }) {
  const [catalogue, params] = await Promise.all([getPublicCatalogue(), searchParams]);
  const products = catalogue.filter((product) => isBrowsable(product) && (!collection || product.category === collection));
  const details = collection && collections[collection];
  const path = collectionHref(collection);

  // Match the default visible retail list, including its featured-first order.
  const items = products.filter((product) => availableVariants(product, "retail").length > 0)
    .sort((a, b) => Number(b.featured) - Number(a.featured));
  const collectionData = details && items.length && !params.q && !params.variety && !params.sort && !params.channel ? {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: details.title,
    url: siteUrl(path),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((product, index) => ({
        "@type": "ListItem", position: index + 1, name: product.name, url: siteUrl(productHref(product)),
      })),
    },
  } : null;

  return <>
    {details && <StructuredData data={breadcrumbs([{ path: "/", label: "Home" }, { path: "/shop", label: "Shop" }, { path, label: details.label }])} />}
    {collectionData && <StructuredData data={collectionData} />}
    <ShopCatalogue products={products} collection={collection} />
    {details && <section className="wrap collection-guide" aria-labelledby="collection-guide-heading">
      <h2 id="collection-guide-heading">{details.guideHeading}</h2>
      {details.guide.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </section>}
  </>;
}

export function ShopLanding({ collection, searchParams }: ShopPageProps & { collection?: Category }) {
  return <>
    <CatalogueBanner collection={collection} />
    <Suspense fallback={<CatalogueSkeleton />}><Catalogue collection={collection} searchParams={searchParams} /></Suspense>
  </>;
}
