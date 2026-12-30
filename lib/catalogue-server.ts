import { cache } from "react";
import { connection } from "next/server";
import type { Pool, PoolClient } from "pg";
import type { Product, Variant } from "./catalog";
import { initialProducts } from "./catalogue-seed";
import { databaseOrNull, transaction } from "./database";

interface Override {
  product_id: string;
  deleted: boolean;
  revision: number;
  document: Pick<Product, "name" | "hindi" | "summary" | "description" | "active" | "featured" | "variants">;
}

export type AdminProduct = { product: Product; revision: number };

export async function readCatalogue(db: Pool | PoolClient | null): Promise<AdminProduct[]> {
  const { rows } = db
    ? await db.query<Override>("SELECT product_id, deleted, revision, document FROM catalogue_overrides")
    : { rows: [] };
  const overrides = new Map(rows.map((row) => [row.product_id, row]));
  return initialProducts.flatMap((product) => {
    const override = overrides.get(product.id);
    if (override?.deleted) return [];
    return [{ product: { ...product, ...override?.document }, revision: override?.revision ?? 0 }];
  });
}

export const getPublicCatalogue = cache(async () => {
  const db = databaseOrNull();
  if (db) await connection();
  return (await readCatalogue(db)).map(({ product }) => product);
});

export function featuredProducts(products: readonly Product[]) {
  return products.filter((item) => item.featured && item.active && item.variants.some((option) => option.active)).slice(0, 6);
}

const catalogueLock = 821930;

export function lockCatalogue(client: PoolClient, exclusive = false) {
  return exclusive
    ? client.query("SELECT pg_advisory_xact_lock($1)", [catalogueLock])
    : client.query("SELECT pg_advisory_xact_lock_shared($1)", [catalogueLock]);
}

type Update = { revision: number; deleted: boolean; document: Override["document"] };

function record(input: unknown): input is Record<string, unknown> {
  return typeof input === "object" && input !== null && !Array.isArray(input);
}

function parseText(value: unknown, limit: number, optional = false) {
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  return text.length <= limit && (optional || text.length > 0) && !/[\u0000-\u001f\u007f]/.test(text) ? text : undefined;
}

function paise(value: unknown) {
  return value === null || (typeof value === "number" && Number.isSafeInteger(value) && value >= 0 && value <= 100000000) ? value : undefined;
}

function parseUpdate(value: unknown, product: Product): Update | null {
  if (!record(value) || typeof value.revision !== "number" || !Number.isSafeInteger(value.revision) || value.revision < 0) return null;
  const revision = value.revision;
  const { name, hindi, summary, description, active, featured, variants } = product;
  if (value.deleted === true) return { revision, deleted: true, document: { name, hindi, summary, description, active, featured, variants } };
  const title = parseText(value.name, 90);
  const translation = parseText(value.hindi, 80, true);
  const brief = parseText(value.summary, 180);
  const details = parseText(value.description, 700);
  if (!title || translation === undefined || !brief || !details || typeof value.active !== "boolean" || typeof value.featured !== "boolean" ||
      !Array.isArray(value.variants) || value.variants.length !== variants.length) return null;
  const parsed: Variant[] = [];
  for (const original of variants) {
    const item = value.variants.find((entry) => record(entry) && entry.id === original.id);
    if (!record(item) || typeof item.active !== "boolean") return null;
    const label = parseText(item.label, 55);
    const min = paise(item.pricePaise);
    const max = paise(item.maxPricePaise);
    if (!label || min === undefined || max === undefined || (max !== null && (min === null || max < min))) return null;
    parsed.push({ ...original, label, active: item.active, pricePaise: min, maxPricePaise: max });
  }
  return { revision, deleted: false, document: { name: title, hindi: translation, summary: brief, description: details, active: value.active, featured: value.featured, variants: parsed } };
}

export async function updateCatalogueProduct(db: Pool, id: string, value: unknown) {
  return transaction(db, async (client) => {
    await lockCatalogue(client, true);
    const entry = (await readCatalogue(client)).find(({ product }) => product.id === id);
    if (!entry) return { status: 404, error: "This product is no longer in the catalogue." };
    const update = parseUpdate(value, entry.product);
    if (!update) return { status: 400, error: "Check the product fields and enter a valid price range." };
    if (entry.revision !== update.revision) return { status: 409, error: "This product changed. Refresh the panel before saving." };
    const revision = entry.revision + 1;
    await client.query(
      `INSERT INTO catalogue_overrides (product_id, revision, deleted, document) VALUES ($1, $2, $3, $4)
       ON CONFLICT (product_id) DO UPDATE SET revision = EXCLUDED.revision, deleted = EXCLUDED.deleted, document = EXCLUDED.document`,
      [id, revision, update.deleted, JSON.stringify(update.document)],
    );
    return { status: 200, revision };
  });
}
