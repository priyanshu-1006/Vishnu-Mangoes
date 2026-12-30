"use client";

import { ChevronDown, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { AdminProduct } from "@/lib/catalogue-server";
import { Picture } from "./photo";
import { MissingPhoto } from "./product-card";

function readPrice(data: FormData, key: string) {
  const raw = data.get(key);
  return typeof raw === "string" && raw !== "" ? Math.round(Number(raw) * 100) : null;
}

function CatalogueEditor({ entry }: { entry: AdminProduct }) {
  const router = useRouter();
  const { product, revision } = entry;
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null);
  const photo = product.images[0];

  async function save(payload: object) {
    if (busy) return;
    setFeedback(null);
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, revision }),
      });
      if (!response.ok) {
        setFeedback({ text: (await response.json()).error ?? "Couldn’t save the change.", error: true });
        return;
      }
      setFeedback({ text: "Changes saved.", error: false });
      router.refresh();
    } catch {
      setFeedback({ text: "Couldn’t connect. Try again.", error: true });
    } finally {
      setBusy(false);
    }
  }

  function update(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void save({
      name: data.get("name"), hindi: data.get("hindi"), summary: data.get("summary"), description: data.get("description"),
      active: data.has("active"), featured: data.has("featured"),
      variants: product.variants.map(({ id }) => ({
        id, label: data.get(`pack-${id}`), active: data.has(`pack-active-${id}`),
        pricePaise: readPrice(data, `min-${id}`), maxPricePaise: readPrice(data, `max-${id}`),
      })),
    });
  }

  return <details className="admin-panel admin-product">
    <summary>
      {photo ? <Picture photo={{ ...photo, alt: "" }} sizes="48px" /> : <MissingPhoto compact />}
      <span><strong>{product.name}</strong>{product.hindi && <span lang="hi" className="fruit-hindi"> {product.hindi}</span>}</span>
      <span className="admin-product-state">{product.active ? "Available" : "Off"}{product.featured ? " · Featured" : ""}</span>
      <ChevronDown className="admin-chevron" size={18} aria-hidden="true" />
    </summary>
    <form key={revision} className="admin-edit-form" onSubmit={update}>
      <div className="admin-edit-fields">
        <label>Product name<input name="name" defaultValue={product.name} required maxLength={90} /></label>
        <label>Hindi name<input name="hindi" defaultValue={product.hindi} maxLength={80} /></label>
        <label>Short description<input name="summary" defaultValue={product.summary} required maxLength={180} /></label>
        <label>Details<input name="description" defaultValue={product.description} required maxLength={700} /></label>
      </div>
      <div className="admin-checks">
        <label><input name="active" type="checkbox" defaultChecked={product.active} /> Available in shop</label>
        <label><input name="featured" type="checkbox" defaultChecked={product.featured} /> Featured on homepage</label>
      </div>
      <div className="admin-pack-list">
        {product.variants.map((option) => <fieldset key={option.id} className="admin-pack">
          <legend>{option.channel === "retail" ? "Retail" : "Wholesale"} · {option.label}</legend>
          <label>Pack label<input name={`pack-${option.id}`} defaultValue={option.label} required maxLength={55} /></label>
          <label>Price from ₹<input name={`min-${option.id}`} type="number" step="0.01" min="0" max="1000000" placeholder="Ask for price" defaultValue={option.pricePaise === null ? "" : option.pricePaise / 100} /></label>
          <label>Price to ₹<input name={`max-${option.id}`} type="number" step="0.01" min="0" max="1000000" placeholder="Optional" defaultValue={option.maxPricePaise == null ? "" : option.maxPricePaise / 100} /></label>
          <label className="admin-check"><input name={`pack-active-${option.id}`} type="checkbox" defaultChecked={option.active} /> Offer this pack</label>
        </fieldset>)}
      </div>
      <div className="button-row">
        <button type="submit" className="button button-primary" disabled={busy}>{busy ? "Saving…" : "Save product"}</button>
        <button type="button" className="button button-outline admin-delete" disabled={busy} onClick={() => {
          if (window.confirm(`Permanently remove ${product.name} from the catalogue? Its past enquiries will remain in the order list.`)) void save({ deleted: true });
        }}>Delete product</button>
      </div>
      {feedback && <p role={feedback.error ? "alert" : "status"} className={feedback.error ? "checkout-error" : ""}>{feedback.text}</p>}
    </form>
  </details>;
}

export function AdminCatalogue({ entries }: { entries: AdminProduct[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const matches = entries.filter(({ product }) => (!category || product.category === category) &&
    `${product.name} ${product.hindi ?? ""} ${product.searchTerms}`.toLowerCase().includes(query.trim().toLowerCase()));

  return <section id="catalogue" className="admin-section" aria-labelledby="admin-catalogue-heading">
    <h2 id="admin-catalogue-heading">Catalogue</h2>
    <p>Open a product to update packs, price ranges, availability or featured status.</p>
    <div className="admin-controls">
      <label><span className="sr-only">Find a product</span><span className="search-field"><Search size={17} aria-hidden="true" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a product" /></span></label>
      <label><span className="sr-only">Product category</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All products</option><option value="mangoes">Mangoes</option><option value="fruit">Other fruit</option></select></label>
    </div>
    <div className="admin-list">
      {matches.map((entry) => <CatalogueEditor key={entry.product.id} entry={entry} />)}
      {!matches.length && <p>No products match.</p>}
    </div>
  </section>;
}
