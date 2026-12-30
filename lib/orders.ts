import type { Pool } from "pg";
import { cartLineLimit, findCartVariant, priceRange, validQuantity, type CartLine, type Channel } from "./catalog";
import { lockCatalogue, readCatalogue } from "./catalogue-server";
import { transaction } from "./database";
import { whatsappLink } from "./site";

export type OrderItem = {
  variantId: string;
  product: string;
  pack: string;
  channel: Channel;
  quantity: number;
  pricePaise: number | null;
  maxPricePaise: number | null;
};

export type OrderRecord = {
  id: string;
  customer_name: string;
  selection: CartLine[];
  items: OrderItem[];
  created_at: Date;
};

export function reference(id: string) {
  return `VM-${id.replaceAll("-", "").slice(0, 12).toUpperCase()}`;
}

type OrderDraft = { id: string; name: string; lines: CartLine[] };

export function parseOrder(value: unknown): OrderDraft | null {
  if (typeof value !== "object" || value === null) return null;
  const { id, name, lines } = value as Record<string, unknown>;
  if (typeof id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id) ||
    typeof name !== "string" || /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/.test(name) ||
    !Array.isArray(lines) || !lines.length || lines.length > cartLineLimit) return null;
  const displayName = name.trim().replace(/\s+/g, " ");
  if (!displayName || displayName.length > 60) return null;
  const selection = new Map<string, number>();
  for (const item of lines) {
    if (!item || typeof item.variantId !== "string" || !/^[a-z0-9-]{1,64}$/.test(item.variantId) ||
        !validQuantity(item.quantity) || selection.has(item.variantId)) return null;
    selection.set(item.variantId, item.quantity);
  }
  const normalized = Array.from(selection, ([variantId, quantity]) => ({ variantId, quantity }));
  normalized.sort((a, b) => a.variantId.localeCompare(b.variantId, "en"));
  return { id: id.toLowerCase(), name: displayName, lines: normalized };
}

function handoff(order: Pick<OrderRecord, "id" | "customer_name" | "items">) {
  const ref = reference(order.id);
  const lines = order.items.map((item) => {
    const channel = item.channel === "retail" ? "Retail" : "Wholesale";
    const price = item.pricePaise === null ? "" : ` · ${priceRange(item.pricePaise, item.maxPricePaise)} per pack`;
    return `• ${item.quantity} × ${item.product} — ${item.pack} (${channel})${price}`;
  });
  const message = [`Hi Vishnu Mangoes, my name is ${order.customer_name}.`, `Order enquiry ${ref}`, "", ...lines, "", "Please confirm availability, final price and delivery options."].join("\n");
  return { reference: ref, url: whatsappLink(message) };
}

export async function findOrder(db: Pool, draft: OrderDraft) {
  const { rows } = await db.query<OrderRecord>("SELECT * FROM whatsapp_orders WHERE id = $1", [draft.id]);
  return rows[0] ? existingHandoff(rows[0], draft) : null;
}

function existingHandoff(order: OrderRecord, draft: OrderDraft) {
  const same = order.customer_name === draft.name && order.selection.length === draft.lines.length &&
    order.selection.every((line, index) => line.variantId === draft.lines[index].variantId && line.quantity === draft.lines[index].quantity);
  return same ? { status: 200, ...handoff(order) } : { status: 409, error: "This reference already belongs to a different cart." };
}

export function saveOrder(db: Pool, draft: OrderDraft) {
  return transaction(db, async (client) => {
    await lockCatalogue(client);
    const existing = await client.query<OrderRecord>("SELECT * FROM whatsapp_orders WHERE id = $1", [draft.id]);
    if (existing.rows[0]) return existingHandoff(existing.rows[0], draft);
    const products = (await readCatalogue(client)).map(({ product }) => product);
    const items: OrderItem[] = [];
    for (const line of draft.lines) {
      const entry = findCartVariant(products, line.variantId);
      if (!entry?.product.active || !entry.variant.active) {
        return { status: 409, error: "A cart item is no longer available. Refresh your cart and remove it before continuing." };
      }
      items.push({
        variantId: line.variantId, product: entry.product.name, pack: entry.variant.label,
        channel: entry.variant.channel, quantity: line.quantity, pricePaise: entry.variant.pricePaise,
        maxPricePaise: entry.variant.maxPricePaise ?? null,
      });
    }
    const order = { id: draft.id, customer_name: draft.name, items };
    const result = handoff(order);
    if (result.url.length > 7500) return { status: 400, error: "Your list is too long for WhatsApp. Please split it into two enquiries." };
    const inserted = await client.query<OrderRecord>(
      `INSERT INTO whatsapp_orders (id, customer_name, selection, items) VALUES ($1, $2, $3, $4)
       ON CONFLICT (id) DO NOTHING RETURNING *`,
      [draft.id, draft.name, JSON.stringify(draft.lines), JSON.stringify(items)],
    );
    if (inserted.rowCount) return { status: 201, ...result };
    const { rows } = await client.query<OrderRecord>("SELECT * FROM whatsapp_orders WHERE id = $1", [draft.id]);
    return existingHandoff(rows[0], draft);
  });
}

export const orderPageSize = 25;
export function recentOrders(db: Pool, page: number) {
  return db.query<OrderRecord>("SELECT * FROM whatsapp_orders ORDER BY created_at DESC, id DESC LIMIT $1 OFFSET $2", [orderPageSize + 1, (page - 1) * orderPageSize]);
}
