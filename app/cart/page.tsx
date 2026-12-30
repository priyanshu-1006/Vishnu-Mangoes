import type { Metadata } from "next";
import { CartView } from "@/components/store";

export const metadata: Metadata = { title: "Your cart", description: "Review sample purchases in the Vishnu Mangoes demo cart." };

export default function CartPage() {
  return <CartView />;
}
