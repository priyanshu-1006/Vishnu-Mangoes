import { Suspense } from "react";
import { ShopCatalogue } from "@/components/store";
import { CatalogueSkeleton } from "@/components/skeleton";
import { CatalogueBanner } from "./catalogue-banner";
import { getPublicCatalogue } from "@/lib/catalogue-server";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/shop",
  title: "Buy Mangoes & Fruit in Mumbai",
  description: "Shop Ratnagiri and Devgad Alphonso mangoes, Kesar, Langra, Dashehari and seasonal fruit from Vishnu Mangoes in Mumbai. Explore retail and wholesale packs.",
});

async function Catalogue() {
  const products = (await getPublicCatalogue()).filter((product) => product.active);
  return <ShopCatalogue products={products} />;
}

export default function ShopPage() {
  return (
    <>
      <CatalogueBanner />
      <Suspense fallback={<CatalogueSkeleton />}><Catalogue /></Suspense>
    </>
  );
}
