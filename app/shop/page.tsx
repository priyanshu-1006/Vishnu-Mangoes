import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalogue } from "@/components/store";
import { CatalogueSkeleton } from "@/components/skeleton";
import { CatalogueBanner } from "./catalogue-banner";
import { getPublicCatalogue } from "@/lib/catalogue-server";

export const metadata: Metadata = {
  title: "Shop mangoes and fruit",
  description: "Browse Alphonso, Kesar and other mango varieties alongside fruit for retail and wholesale.",
};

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
