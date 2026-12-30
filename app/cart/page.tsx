import type { Metadata } from "next";
import { CartView } from "@/components/store";
import { getPublicCatalogue } from "@/lib/catalogue-server";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review your cart and prepare a WhatsApp enquiry for Vishnu Mangoes.",
  robots: { index: false, follow: false },
};

export default async function CartPage() {
  return <CartView products={await getPublicCatalogue()} />;
}
