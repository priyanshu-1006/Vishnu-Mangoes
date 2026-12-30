"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products } from "@/lib/catalog";

type Line = { variantId: string; quantity: number };

interface Cart {
  lines: Line[];
  ready: boolean;
  count: number;
  add: (variantId: string, quantity: number) => void;
  update: (variantId: string, quantity: number) => void;
  remove: (variantId: string) => void;
}

export const quantityLimit = 99;
const storageKey = "vishnu-mangoes.demo-cart.v1";
const CartContext = createContext<Cart | null>(null);

export function findCartVariant(variantId: string) {
  for (const product of products) {
    const variant = product.variants.find((item) => item.id === variantId && item.active);
    if (variant) return { product, variant };
  }
  return undefined;
}

function validQuantity(quantity: unknown): quantity is number {
  return typeof quantity === "number" && Number.isInteger(quantity) && quantity >= 1 && quantity <= quantityLimit;
}

function readCart(value: string | null): Line[] {
  try {
    const parsed: unknown = JSON.parse(value ?? "null");
    if (!Array.isArray(parsed)) return [];
    const byVariant = new Map<string, number>();
    for (const item of parsed) {
      if (!item || typeof item.variantId !== "string" || !validQuantity(item.quantity) || !findCartVariant(item.variantId)) continue;
      const quantity = (byVariant.get(item.variantId) ?? 0) + item.quantity;
      byVariant.set(item.variantId, Math.min(quantity, quantityLimit));
    }
    return Array.from(byVariant, ([variantId, quantity]) => ({ variantId, quantity }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        setLines(readCart(window.localStorage.getItem(storageKey)));
      } catch {
        // Keep the in-memory demo usable if storage is blocked.
      }
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(lines));
    } catch {
      // The cart can still be used for this visit.
    }
  }, [lines, ready]);

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  function add(variantId: string, quantity: number) {
    if (!ready || !findCartVariant(variantId) || !validQuantity(quantity)) return;
    setLines((current) => {
      const existing = current.find((line) => line.variantId === variantId);
      if (!existing) return [...current, { variantId, quantity }];
      return current.map((line) => line.variantId === variantId
        ? { ...line, quantity: Math.min(line.quantity + quantity, quantityLimit) }
        : line);
    });
  }

  function update(variantId: string, quantity: number) {
    if (!ready || !validQuantity(quantity)) return;
    setLines((current) => current.map((line) => line.variantId === variantId ? { ...line, quantity } : line));
  }

  function remove(variantId: string) {
    setLines((current) => current.filter((line) => line.variantId !== variantId));
  }

  return <CartContext.Provider value={{ lines, ready, count, add, update, remove }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("CartProvider is required");
  return cart;
}
