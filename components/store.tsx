"use client";

import { RouteLink as Link } from "./route-transition";
import { ArrowLeft, ArrowRight, MessageCircle, Minus, Plus, Search, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { availableVariants, cartLineLimit, categoryFrom, channelFrom, collectionHref, findCartVariant, priceRange, productHref, quantityLimit, searchableProducts, type Category, type Channel, type Photo, type Product } from "@/lib/catalog";
import { useCart } from "./cart-state";
import { Picture } from "./photo";
import { CatalogueFrame } from "./catalogue-frame";
import { MissingPhoto, ProductCard } from "./product-card";
import { CartSkeleton } from "./skeleton";

const categoryLinks = [
  { label: "All products" },
  { category: "mangoes", label: "Mangoes" },
  { category: "fruit", label: "Other fruit" },
] as const satisfies readonly { category?: Category; label: string }[];

export function ShopCatalogue({ products, collection }: { products: Product[]; collection?: Category }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const channel = channelFrom(params.get("channel") ?? undefined);
  const query = params.get("q") ?? "";
  const searchInput = useRef<HTMLInputElement>(null);
  const variety = params.get("variety") ?? "";
  const category = collection ?? categoryFrom(params.get("category") ?? undefined);
  const sort = params.get("sort") ?? "featured";
  const categoryProducts = products.filter((product) => !category || product.category === category);
  const channelProducts = searchableProducts(categoryProducts, "", channel);
  const matches = searchableProducts(channelProducts, query).filter((product) => !variety || product.variety === variety);
  if (sort === "featured") matches.sort((a, b) => Number(b.featured) - Number(a.featured));
  if (sort === "name") matches.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "price-asc" || sort === "price-desc") {
    const min = (product: Product) => Math.min(...availableVariants(product, channel).map((variant) => variant.pricePaise ?? Infinity));
    matches.sort((a, b) => {
      const left = min(a), right = min(b);
      if (left === right) return 0;
      if (left === Infinity || right === Infinity) return left === Infinity ? 1 : -1;
      return sort === "price-asc" ? left - right : right - left;
    });
  }

  function url(updates: Record<string, string>, currentParams = params.toString(), path = pathname) {
    const next = new URLSearchParams(currentParams);
    for (const [key, value] of Object.entries(updates)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    return next.size ? `${path}?${next}` : path;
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
      <p className="channel-copy">{channel === "retail" ? "Browse fruit for home, sharing and gifting." : "Browse bulk packs for retailers, events and businesses."}</p>
      <nav className="catalogue-categories" aria-label="Product categories">
        {categoryLinks.map((item) => {
          const key = "category" in item ? item.category : undefined;
          return <Link key={item.label} href={url({ category: "", variety: "" }, params.toString(), collectionHref(key))} scroll={false} aria-current={category === key ? "page" : undefined}>{item.label}</Link>;
        })}
      </nav>
      <div className="catalogue-controls">
        <div className="search-field" role="search" aria-label="Search shop">
          <Search size={20} aria-hidden="true" />
          <label className="sr-only" htmlFor="shop-search">Search shop</label>
          <input ref={searchInput} id="shop-search" type="search" placeholder="Search mangoes or fruit" maxLength={120} defaultValue={query} onChange={(event) => update("q", event.target.value)} />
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
      <p className="result-count" role="status">{matches.length} {matches.length === 1 ? "product" : "products"}</p>
      {matches.length ? (
        <>
          <h2 className="sr-only">Catalogue results</h2>
          <div className="product-grid">{matches.map((product) => <ProductCard key={product.id} product={product} channel={channel} showPrice />)}</div>
        </>
      ) : (
        <div className="empty-state">
          <Search size={30} aria-hidden="true" />
          <h2>No products found</h2><p>Try a different name or clear your search and filters.</p>
          <Link href={url({ q: "", variety: "", category: "" })} scroll={false} className="button button-primary">Clear search and filter</Link>
        </div>
      )}
      <div className="market-callout">
        <div><h2>Need help with your selection?</h2><p>Ask about seasonal availability or packs for {channel === "retail" ? "home and gifting" : "wholesale and resale"}.</p></div>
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
  const variants = product.active ? availableVariants(product, channel) : [];
  const variant = variants.find((item) => item.id === variantId) ?? (variants.length === 1 ? variants[0] : undefined);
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
          {photoIndex === 0 ? (
            <CatalogueFrame hasPhoto={Boolean(photo)} finished={photo?.studioIllustration}>
              {photo ? <ProductPhoto key={photo.src} photo={photo} /> : <MissingPhoto className="detail-photo" />}
            </CatalogueFrame>
          ) : photo && <ProductPhoto key={photo.src} photo={photo} />}
          {product.images.length > 1 && <div className="thumbnails" aria-label="Product photos">
            {product.images.map((item, index) => (
              <button key={item.src} type="button" className="thumbnail" aria-pressed={photoIndex === index} aria-label={index === 0 ? "Show mango photo" : index === 1 ? "Show packaging photo" : `Show ${item.alt.toLowerCase()}`} onClick={() => setPhotoIndex(index)}>
                <Picture photo={{ ...item, alt: "" }} sizes="84px" />
              </button>
            ))}
          </div>}
          {photo?.studioIllustration && <p className="photo-credit">Catalogue illustration. Fruit appearance varies by lot.{photo.reference && <> Based on <a href={photo.reference.href}>{photo.reference.label}</a>.</>}</p>}
          {photo?.credit && <p className="photo-credit">Reference photo by <a href={photo.credit.source}>{photo.credit.author}</a>. {photo.credit.licenseUrl ? <a href={photo.credit.licenseUrl}>{photo.credit.license}</a> : photo.credit.license}. Resized and cropped for display.</p>}
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{product.category === "mangoes" ? "Mango varieties" : "Fruit catalogue"}</span>
          <h1>{product.name}</h1>
          {product.hindi && <p className="fruit-hindi" lang="hi">{product.hindi}</p>}
          <p className="page-lead">{product.description}</p>
          <div className="segmented" role="group" aria-label="Buying options">
            <button type="button" aria-pressed={channel === "retail"} onClick={() => changeChannel("retail")}>Retail</button>
            <button type="button" aria-pressed={channel === "wholesale"} onClick={() => changeChannel("wholesale")}>Wholesale</button>
          </div>
          {variants.length > 0 && <fieldset className="variant-options">
            <legend>Choose a pack</legend>
            {variants.map((item) => (
              <label key={item.id} className="variant-option">
                <input type="radio" name="variant" checked={variant?.id === item.id} onChange={() => { setVariantId(item.id); setStatus(""); }} />
                <span>{item.label}</span><strong>{priceRange(item.pricePaise, item.maxPricePaise)}</strong>
              </label>
            ))}
          </fieldset>}
          {variants.length > 0 ? (
            <div className="add-row">
              <Stepper name="Quantity" value={quantity} onChange={setQuantity} />
              <button
                type="button"
                className="button button-primary"
                disabled={!variant || !cart.ready}
                onClick={() => {
                  if (!variant) return;
                  const existing = cart.lines.find((line) => line.variantId === variant.id);
                  if (!existing && cart.lines.length >= cartLineLimit) {
                    setStatus("Your cart is full. Remove an item before adding another.");
                    return;
                  }
                  const remaining = quantityLimit - (existing?.quantity ?? 0);
                  if (quantity > remaining) {
                    setStatus(remaining ? `You can add up to ${remaining} more of this option.` : "This option has reached the cart quantity limit.");
                    return;
                  }
                  cart.add(variant.id, quantity);
                  setStatus(`Added ${quantity} × ${variant.label} to your cart.`);
                }}
              ><ShoppingBag size={18} aria-hidden="true" /> Add to cart</button>
            </div>
          ) : <p className="muted">{product.active ? "No packs are available for this buying option." : "This product is currently unavailable."}</p>}
          <div className="add-status" role="status">{status || (variant ? "Final availability and price are confirmed on WhatsApp." : variants.length ? "Select a pack to add it to your cart." : "")}</div>
          {status.startsWith("Added") && <Link className="text-link cart-confirmation" href="/cart">View cart <ArrowRight size={16} aria-hidden="true" /></Link>}
        </div>
      </div>
    </section>
  );
}

export function CartView({ products }: { products: Product[] }) {
  const cart = useCart();
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [handoff, setHandoff] = useState<{ reference: string; url: string } | null>(null);
  const inFlight = useRef(false);
  const draft = useRef<{ selection: string; id: string } | null>(null);
  const items = cart.lines.map((line) => ({ ...line, match: findCartVariant(products, line.variantId) }));
  const blocked = items.some(({ match }) => !match?.product.active || !match.variant.active);
  const quoted = items.some(({ match }) => match?.variant.pricePaise == null);
  let min = 0;
  let max = 0;
  for (const { match, quantity } of items) {
    const variant = match?.variant;
    if (variant?.pricePaise == null) continue;
    min += variant.pricePaise * quantity;
    max += (variant.maxPricePaise ?? variant.pricePaise) * quantity;
  }
  const selection = JSON.stringify([name.trim(), cart.lines]);

  async function checkout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || blocked) return;
    if (!name.trim()) {
      setCheckoutError("Enter the name you’d like us to use.");
      return;
    }
    inFlight.current = true;
    setSaving(true);
    setCheckoutError("");
    try {
      if (draft.current?.selection !== selection) draft.current = { selection, id: crypto.randomUUID() };
      const response = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: draft.current.id, name, lines: cart.lines }),
      });
      const result = await response.json() as { reference?: string; url?: string; error?: string };
      if (!response.ok || !result.url || !result.reference) {
        setCheckoutError(result.error ?? "We couldn’t save your enquiry. Please try again.");
        if (response.status === 409) router.refresh();
        return;
      }
      setHandoff({ reference: result.reference, url: result.url });
      window.location.assign(result.url);
    } catch {
      setCheckoutError("We couldn’t open your enquiry. Your cart is still available. Please try again.");
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  }

  return (
    <section className="wrap section cart-page">
      <span className="eyebrow">WhatsApp ordering</span>
      <h1>Your cart</h1>
      <p className="page-lead">Review your fruit and continue to WhatsApp to send your enquiry.</p>
      <p className="sr-only" role="status">{status}</p>
      {!cart.ready ? <CartSkeleton /> : !items.length ? (
        <div className="empty-state">
          <ShoppingBag size={32} aria-hidden="true" /><h2>Your cart is empty</h2>
          <p>Explore the catalogue and add fruit to get started.</p>
          <Link href="/shop" className="button button-primary">Explore the shop <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-items">
            {items.map(({ match, quantity, variantId }) => {
              const { product, variant } = match ?? {};
              const available = Boolean(product?.active && variant?.active);
              const title = product?.name ?? "Removed product";
              const photo = product?.images[0];
              return (
                <li className="cart-item" key={variantId}>
                  {photo ? <Picture photo={photo} sizes="112px" /> : <MissingPhoto compact />}
                  <div className="cart-item-copy">
                    {product && variant ? <Link href={productHref(product, variant.channel)}>{title}</Link> : <strong>{title}</strong>}
                    {variant && <p>{variant.label} · {variant.channel === "retail" ? "Retail" : "Wholesale"}</p>}
                    {!available && <p className="checkout-error">Currently unavailable</p>}
                    <button className="remove-link" type="button" aria-label={`Remove ${title}${variant ? `, ${variant.label}` : ""}`} onClick={() => { cart.remove(variantId); setHandoff(null); setStatus(`${title} removed.`); }}>Remove</button>
                  </div>
                  {available && variant && <div className="cart-item-actions">
                    <Stepper name={`Quantity for ${title}, ${variant.label}`} value={quantity} onChange={(value) => { cart.update(variantId, value); setHandoff(null); setStatus(`${title} quantity updated to ${value}.`); }} />
                    <strong className="line-total">{priceRange(variant.pricePaise === null ? null : variant.pricePaise * quantity, variant.maxPricePaise == null ? null : variant.maxPricePaise * quantity)}</strong>
                  </div>}
                </li>
              );
            })}
          </ul>
          <aside className="cart-summary" aria-labelledby="cart-summary-heading">
            <h2 id="cart-summary-heading">Cart summary</h2>
            <div className="subtotal"><span>{quoted ? "Price on request" : "Estimated subtotal"}</span><strong>{quoted ? "Ask on WhatsApp" : priceRange(min, max)}</strong></div>
            <form className="checkout-form" onSubmit={checkout}>
              <label htmlFor="checkout-name">What should we call you?</label>
              <input id="checkout-name" value={name} onChange={(event) => { setName(event.target.value); setHandoff(null); }} autoComplete="given-name" placeholder="Your name" required maxLength={60} />
              <p>We’ll save your name and cart with the enquiry. Send the prepared message in WhatsApp to confirm availability, pricing and delivery with our team.</p>
              {blocked && <p className="checkout-error">Remove unavailable items to continue.</p>}
              {checkoutError && <p className="checkout-error" role="alert">{checkoutError}</p>}
              <button type="submit" className="button button-primary" disabled={saving || blocked}><MessageCircle size={18} aria-hidden="true" />{saving ? "Saving your enquiry…" : "Continue to WhatsApp"}</button>
              {handoff && <p role="status">Enquiry {handoff.reference} saved. <a className="text-link" href={handoff.url}>Open WhatsApp</a></p>}
            </form>
          </aside>
        </div>
      )}
    </section>
  );
}
