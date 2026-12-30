import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalogue } from "@/components/store";
import { CatalogueSkeleton } from "@/components/skeleton";
import { CatalogueBanner } from "./catalogue-banner";

export const metadata: Metadata = {
  title: "Shop mangoes",
  description: "Browse sample Alphonso, Kesar and Banganapalli mango packs for retail and wholesale.",
};

export default function ShopPage() {
  return (
    <>
      <CatalogueBanner />
      <Suspense fallback={<CatalogueSkeleton />}><ShopCatalogue /></Suspense>
    </>
  );
}
