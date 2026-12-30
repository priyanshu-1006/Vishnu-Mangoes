"use client";

import { RouteLink as Link, useRouteTransition } from "./route-transition";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { productHref, searchProducts } from "@/lib/catalog";
import { Picture } from "./photo";
import { useCart } from "./cart-state";
import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/our-story", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const trigger = document.activeElement;
    dialog.showModal();
    dialog.querySelector<HTMLElement>("[data-initial-focus]")?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="overlay"
      aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
      }}
    >
      <div className="overlay-heading">
        <h2 id={titleId}>{title}</h2>
        <button className="icon-button" type="button" aria-label={`Close ${title.toLowerCase()}`} onClick={onClose}><X /></button>
      </div>
      {children}
    </dialog>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const start = useRouteTransition();
  const matches = searchProducts(query);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const href = query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop";
    start(href);
    router.push(href);
    onClose();
  }

  return (
    <Modal title="Search mangoes" onClose={onClose}>
      <form className="search-field" role="search" onSubmit={submit}>
        <Search size={20} aria-hidden="true" />
        <label className="sr-only" htmlFor="site-search">Search the catalogue</label>
        <input id="site-search" type="search" placeholder="Try Alphonso or Kesar" value={query} onChange={(event) => setQuery(event.target.value)} data-initial-focus />
        {query && <button className="icon-button" type="button" aria-label="Clear search" onClick={() => { setQuery(""); document.getElementById("site-search")?.focus(); }}><X size={18} /></button>}
      </form>
      <p className="overlay-label" role="status">
        {query.trim() ? `${matches.length} ${matches.length === 1 ? "result" : "results"} · Demo catalogue` : "Explore the demo catalogue"}
      </p>
      {matches.length ? (
        <ul className="search-results">
          {matches.map((product) => (
            <li key={product.id}>
              <Link href={productHref(product)} onClick={onClose}>
                <Picture photo={{ ...product.images[0], alt: "" }} sizes="64px" />
                <span>{product.name}</span><ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      ) : <p className="muted">No mangoes match your search. Try a variety like Alphonso, Kesar or Banganapalli.</p>}
      <Link className="text-link" href={query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop"} onClick={onClose}>Open catalogue <ArrowRight size={17} aria-hidden="true" /></Link>
    </Modal>
  );
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return navigation.map(({ href, label }) => {
    const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
    return <Link key={href} href={href} prefetch={false} aria-current={active ? "page" : undefined} onClick={onNavigate}>{label}</Link>;
  });
}

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState<"search" | "menu" | null>(null);
  const close = () => setOpen(null);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand showName />
        <nav className="desktop-nav" aria-label="Main navigation"><NavLinks pathname={pathname} /></nav>
        <div className="header-actions">
          <ThemeToggle />
          <button className="icon-button" type="button" aria-label="Search" aria-haspopup="dialog" onClick={() => setOpen("search")}><Search size={23} /></button>
          <Link className="icon-button bag-link" href="/cart" prefetch={false} aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}><ShoppingBag size={23} />{count > 0 && <span key={count} className="bag-count" aria-hidden="true">{count}</span>}</Link>
          <button className="icon-button menu-button" type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => setOpen("menu")}><Menu size={24} /></button>
        </div>
      </div>
      {open === "search" && <SearchPanel onClose={close} />}
      {open === "menu" && (
        <Modal title="Menu" onClose={close}>
          <nav className="mobile-nav" aria-label="Mobile navigation"><NavLinks pathname={pathname} onNavigate={close} /></nav>
          <Link className="text-link" href="/packaging" onClick={close}>Packaging options <ArrowRight size={17} aria-hidden="true" /></Link>
        </Modal>
      )}
    </header>
  );
}
