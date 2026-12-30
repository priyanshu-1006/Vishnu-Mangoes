"use client";

import { RouteLink as Link } from "./route-transition";
import { ArrowLeft, ArrowRight, Minus, Plus, Search, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { availableVariants, channelFrom, money, productHref, searchProducts, type Channel, type Photo, type Product } from "@/lib/catalog";
import { findCartVariant, quantityLimit, useCart } from "./cart-state";
import { Picture } from "./photo";
import { ProductCard } from "./product-card";
import { CartSkeleton } from "./skeleton";

export function ShopCatalogue() {
  const pathname = usePathname();
  const params = useSearchParams();
  const channel = channelFrom(params.get("channel") ?? undefined);
  const query = params.get("q") ?? "";
  const searchInput = useRef<HTMLInputElement>(null);
  const variety = params.get("variety") ?? "";
  const sort = params.get("sort") ?? "featured";
  const channelProducts = searchProducts("", channel);
  const matches = searchProducts(query, channel).filter((product) => !variety || product.variety === variety);
  if (sort === "name") matches.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "price-asc" || sort === "price-desc") {
    const min = (product: Product) => Math.min(...availableVariants(product, channel).map((variant) => variant.pricePaise));
    matches.sort((a, b) => sort === "price-asc" ? min(a) - min(b) : min(b) - min(a));
  }

  function url(updates: Record<string, string>, currentParams = params.toString()) {
    const next = new URLSearchParams(currentParams);
    for (const [key, value] of Object.entries(updates)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    return next.size ? `${pathname}?${next}` : pathname;
  }

  function update(key: string, value: string) {
    window.history.replaceState(null, "", url({ [key]: value }, window.location.search));
  }

  useEffect(() => {
    const currentQuery = new URLSearchParams(window.location.search).get("q") ?? "";
    if (searchInput.current && query === currentQuery && searchInput.current.value !== query) {
      searchInput.current.value = query;
    }
  }, [query]);

  return (
    <section className="wrap section catalogue" aria-label="Browse fruit">
      <nav className="segmented" aria-label="Buying options">
        <Link href={url({ channel: "" })} scroll={false} aria-current={channel === "retail" ? "page" : undefined}>Retail</Link>
        <Link href={url({ channel: "wholesale" })} scroll={false} aria-current={channel === "wholesale" ? "page" : undefined}>Wholesale</Link>
      </nav>
      <p className="channel-copy">{channel === "retail" ? "Browse sample mango boxes for home and gifting." : "Browse sample cartons for retailers, events and larger orders."}</p>
      <div className="catalogue-controls">
        <div className="search-field" role="search" aria-label="Search shop">
          <Search size={20} aria-hidden="true" />
          <label className="sr-only" htmlFor="shop-search">Search shop</label>
          <input ref={searchInput} id="shop-search" type="search" placeholder="Search mangoes" defaultValue={query} onChange={(event) => update("q", event.target.value)} />
        </div>
        <div className="catalogue-selects">
          <label className="select-label"><SlidersHorizontal size={17} aria-hidden="true" /><span className="sr-only">Variety</span>
            <select value={variety} onChange={(event) => update("variety", event.target.value)}>
              <option value="">All varieties</option>
              {channelProducts.map((product) => <option key={product.id}>{product.variety}</option>)}
            </select>
          </label>
          <label className="select-label"><span className="sr-only">Sort products</span>
            <select value={sort} onChange={(event) => update("sort", event.target.value)}>
              <option value="featured">Featured</option><option value="name">Name A–Z</option>
              <option value="price-asc">Price, low to high</option><option value="price-desc">Price, high to low</option>
            </select>
          </label>
        </div>
      </div>
      <p className="result-count" role="status">{matches.length} {matches.length === 1 ? "variety" : "varieties"}</p>
      {matches.length ? (
        <>
          <h2 className="sr-only">Mango varieties</h2>
          <div className="product-grid">{matches.map((product) => <ProductCard key={product.id} product={product} channel={channel} showPrice />)}</div>
        </>
      ) : (
        <div className="empty-state">
          <Search size={30} aria-hidden="true" />
          <h2>No mangoes found</h2><p>Try a different variety or clear your search and filter.</p>
          <Link href={url({ q: "", variety: "" })} scroll={false} className="button button-primary">Clear search and filter</Link>
        </div>
      )}
      <div className="market-callout">
        <div><h2>Looking for other fruit?</h2><p>Ask about seasonal fruit for {channel === "retail" ? "home or gifting" : "wholesale or resale"} through the {channel} enquiry page.</p></div>
        <Link className="button button-outline" href={`/contact?interest=${channel}`}>{channel === "retail" ? "Retail enquiry" : "Wholesale enquiry"} <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

function Stepper({ name, value, onChange }: { name: string; value: number; onChange: (value: number) => void }) {
  return (
    <div className="stepper" role="group" aria-label={name}>
      <button className="icon-button" type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label={`Decrease ${name.toLowerCase()}`}><Minus size={16} /></button>
      <span aria-label={`${name}: ${value}`}>{value}</span>
      <button className="icon-button" type="button" onClick={() => onChange(value + 1)} disabled={value >= quantityLimit} aria-label={`Increase ${name.toLowerCase()}`}><Plus size={16} /></button>
    </div>
  );
}

function ProductPhoto({ photo }: { photo: Photo }) {
  const frame = useRef<HTMLDivElement>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (frame.current?.querySelector("img")?.complete) queueMicrotask(() => setSettled(true));
  }, []);

  return (
    <div ref={frame} className="picture-frame detail-photo">
      <Picture photo={photo} sizes="(min-width: 900px) 46vw, 92vw" eager onSettled={() => setSettled(true)} />
      {!settled && <span className="skeleton media-skeleton" aria-hidden="true" />}
    </div>
  );
}

export function ProductDetail({ product, initialChannel }: { product: Product; initialChannel: Channel }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [channel, setChannel] = useState<Channel>(initialChannel);
  const [variantId, setVariantId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState("");
  const cart = useCart();
  const variants = availableVariants(product, channel);
  const variant = variants.find((item) => item.id === variantId);
  const photo = product.images[photoIndex];

  function changeChannel(next: Channel) {
    setChannel(next);
    setVariantId("");
    setStatus("");
  }

  return (
    <section className="wrap section product-page">
      <Link className="back-link text-link" href={channel === "wholesale" ? "/shop?channel=wholesale" : "/shop"}><ArrowLeft size={16} aria-hidden="true" /> Back to shop</Link>
      <div className="product-detail">
        <div>
          <ProductPhoto key={photo.src} photo={photo} />
          <div className="thumbnails" aria-label="Product photos">
            {product.images.map((item, index) => (
              <button key={item.src} type="button" className="thumbnail" aria-pressed={photoIndex === index} aria-label={index === 0 ? "Show mango photo" : "Show packaging photo"} onClick={() => setPhotoIndex(index)}>
                <Picture photo={{ ...item, alt: "" }} sizes="84px" />
              </button>
            ))}
          </div>
        </div>
        <div className="detail-copy">
          <span className="eyebrow">Demo catalogue</span>
          <h1>{product.name}</h1>
          <p className="page-lead">{product.description}</p>
          <div className="segmented" role="group" aria-label="Buying options">
            <button type="button" aria-pressed={channel === "retail"} onClick={() => changeChannel("retail")}>Retail</button>
            <button type="button" aria-pressed={channel === "wholesale"} onClick={() => changeChannel("wholesale")}>Wholesale</button>
          </div>
          <fieldset className="variant-options">
            <legend>Choose a {channel === "retail" ? "box" : "carton"}</legend>
            {variants.map((item) => (
              <label key={item.id} className="variant-option">
                <input type="radio" name="variant" checked={variantId === item.id} onChange={() => { setVariantId(item.id); setStatus(""); }} />
                <span>{item.label}</span><strong>{money(item.pricePaise)}</strong>
              </label>
            ))}
          </fieldset>
          {variants.length > 0 ? (
            <div className="add-row">
              <Stepper name="Quantity" value={quantity} onChange={setQuantity} />
              <button
                type="button"
                className="button button-primary"
                disabled={!variant || !cart.ready}
                onClick={() => {
                  if (!variant) return;
                  const remaining = quantityLimit - (cart.lines.find((line) => line.variantId === variant.id)?.quantity ?? 0);
                  if (quantity > remaining) {
                    setStatus(remaining ? `You can add up to ${remaining} more of this option.` : "This option has reached the demo cart quantity limit.");
                    return;
                  }
                  cart.add(variant.id, quantity);
                  setStatus(`Added ${quantity} × ${variant.label} to your demo cart.`);
                }}
              ><ShoppingBag size={18} aria-hidden="true" /> Add to cart</button>
            </div>
          ) : <p className="muted">This buying option has no sample packs available.</p>}
          <div className="add-status" role="status">{status || (variant ? "Sample pack sizes and prices." : "Select a pack size to add it to your demo cart.")}</div>
          {status.startsWith("Added") && <Link className="text-link cart-confirmation" href="/cart">View cart <ArrowRight size={16} aria-hidden="true" /></Link>}
        </div>
      </div>
    </section>
  );
}

export function CartView() {
  const cart = useCart();
  const [status, setStatus] = useState("");
  const items = cart.lines.flatMap((line) => {
    const found = findCartVariant(line.variantId);
    return found ? [{ ...line, ...found }] : [];
  });
  const subtotal = items.reduce((sum, item) => sum + item.variant.pricePaise * item.quantity, 0);
  const interest = items.some(({ variant }) => variant.channel === "wholesale") ? "wholesale" : "retail";

  return (
    <section className="wrap section cart-page">
      <span className="eyebrow">Demo catalogue</span>
      <h1>Your cart</h1>
      <p className="page-lead">Review your sample selections for mango season.</p>
      <p className="sr-only" role="status">{status}</p>
      {!cart.ready ? <CartSkeleton /> : !items.length ? (
        <div className="empty-state">
          <ShoppingBag size={32} aria-hidden="true" /><h2>Your cart is empty</h2>
          <p>Explore the catalogue to add a box or carton.</p>
          <Link href="/shop" className="button button-primary">Explore the shop <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-items">
            {items.map(({ product, variant, quantity, variantId }) => (
              <li className="cart-item" key={variantId}>
                <Picture photo={product.images[0]} sizes="112px" />
                <div className="cart-item-copy">
                  <Link href={productHref(product, variant.channel)}>{product.name}</Link>
                  <p>{variant.label} · {variant.channel === "retail" ? "Retail" : "Wholesale"}</p>
                  <button className="remove-link" type="button" aria-label={`Remove ${product.name}, ${variant.label}`} onClick={() => { cart.remove(variantId); setStatus(`${product.name}, ${variant.label} removed.`); }}>Remove</button>
                </div>
                <div className="cart-item-actions">
                  <Stepper name={`Quantity for ${product.name}, ${variant.label}`} value={quantity} onChange={(value) => { cart.update(variantId, value); setStatus(`${product.name} quantity updated to ${value}.`); }} />
                  <strong className="line-total">{money(variant.pricePaise * quantity)}</strong>
                </div>
              </li>
            ))}
          </ul>
          <aside className="cart-summary" aria-labelledby="cart-summary-heading">
            <h2 id="cart-summary-heading">Cart summary</h2>
            <div className="subtotal"><span>Demo subtotal</span><strong>{money(subtotal)}</strong></div>
            <p>This preview uses sample prices. Order submission and payment are disabled.</p>
            <Link href={`/contact?interest=${interest}`} className="button button-primary">View enquiry options <ArrowRight size={17} aria-hidden="true" /></Link>
          </aside>
        </div>
      )}
    </section>
  );
}
