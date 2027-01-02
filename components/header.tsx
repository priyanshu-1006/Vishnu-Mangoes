"use client";

import { RouteLink as Link, useRouteTransition } from "./route-transition";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Photo } from "@/lib/catalog";
import { Picture } from "./photo";
import { useCart } from "./cart-state";
import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/our-story", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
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
  const [results, setResults] = useState<{ query: string; count: number; products: { slug: string; name: string; hindi?: string; photo?: Photo }[] } | null>(null);
  const [failed, setFailed] = useState(false);
  const router = useRouter();
  const start = useRouteTransition();
  const current = results?.query === query ? results : null;

  useEffect(() => {
    const abort = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/catalogue?q=${encodeURIComponent(query)}`, { signal: abort.signal });
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (!abort.signal.aborted) {
          setResults({ ...data, query });
          setFailed(false);
        }
      } catch {
        if (!abort.signal.aborted) setFailed(true);
      }
    }, query ? 140 : 0);
    return () => { window.clearTimeout(timer); abort.abort(); };
  }, [query]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const href = query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop";
    start(href);
    router.push(href);
    onClose();
  }

  return (
    <Modal title="Search mangoes and fruit" onClose={onClose}>
      <form className="search-field" role="search" onSubmit={submit}>
        <Search size={20} aria-hidden="true" />
        <label className="sr-only" htmlFor="site-search">Search the catalogue</label>
        <input id="site-search" type="search" placeholder="Try Alphonso, Payri or apple" value={query} maxLength={120} onChange={(event) => { setFailed(false); setQuery(event.target.value); }} data-initial-focus />
        {query && <button className="icon-button" type="button" aria-label="Clear search" onClick={() => { setQuery(""); document.getElementById("site-search")?.focus(); }}><X size={18} /></button>}
      </form>
      <p className="overlay-label" role="status">
        {failed ? "Search is temporarily unavailable" : !current ? "Searching…" : query.trim() ? `${current.count} ${current.count === 1 ? "result" : "results"}` : "Featured products"}
      </p>
      {current && (current.products.length ? (
        <ul className="search-results">
          {current.products.map((product) => (
            <li key={product.slug}>
              <Link href={`/shop/${product.slug}`} onClick={onClose}>
                {product.photo ? <Picture photo={{ ...product.photo, alt: "" }} sizes="64px" /> : <span aria-hidden="true" />}
                <span>{product.name}{product.hindi && <small className="fruit-hindi" lang="hi"> {product.hindi}</small>}</span><ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      ) : <p className="muted">{query ? "No products match your search." : "Browse the catalogue to find more fruit."}</p>)}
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
