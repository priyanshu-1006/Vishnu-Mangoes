import type { Metadata } from "next";
import { AdminCatalogue } from "@/components/admin-catalogue";
import { AdminLogin, AdminLogout } from "@/components/admin-session";
import { RouteLink as Link } from "@/components/route-transition";
import { adminConfigured, isAdmin } from "@/lib/admin-session";
import { priceRange } from "@/lib/catalog";
import { readCatalogue } from "@/lib/catalogue-server";
import { databaseOrNull } from "@/lib/database";
import { orderPageSize, recentOrders, reference, type OrderRecord } from "@/lib/orders";

export const metadata: Metadata = { title: "Store admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

function OrderList({ rows, page }: { rows: OrderRecord[]; page: number }) {
  return <section id="orders" className="admin-section" aria-labelledby="order-list-heading">
    <h2 id="order-list-heading">Order enquiries</h2>
    <p>Each entry is saved before the shopper opens WhatsApp. Use the reference to match the chat when it arrives.</p>
    <div className="admin-list">
      {rows.slice(0, orderPageSize).map((order) => <details className="admin-panel admin-order" key={order.id}>
        <summary>
          <span><strong>{order.customer_name}</strong><span className="admin-reference">{reference(order.id)}</span></span>
          <time dateTime={order.created_at.toISOString()}>{date.format(order.created_at)} IST</time>
          <span>{order.items.length} {order.items.length === 1 ? "line" : "lines"}</span>
        </summary>
        <ul>{order.items.map((item) => <li key={item.variantId}>
          <strong>{item.quantity} × {item.product}</strong>
          <span>{item.pack} · {item.channel === "retail" ? "Retail" : "Wholesale"} · {priceRange(item.pricePaise, item.maxPricePaise)}</span>
        </li>)}</ul>
      </details>)}
      {!rows.length && <p>{page === 1 ? "No enquiries have been saved yet." : "No enquiries on this page."}</p>}
    </div>
    {(page > 1 || rows.length > orderPageSize) && <nav className="button-row" aria-label="Order pages">
      {page > 1 && <Link className="button button-outline" href={`/admin?orders=${page - 1}#orders`}>Newer enquiries</Link>}
      {rows.length > orderPageSize && <Link className="button button-outline" href={`/admin?orders=${page + 1}#orders`}>Older enquiries</Link>}
    </nav>}
  </section>;
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ orders?: string }> }) {
  const db = databaseOrNull();
  const signedIn = await isAdmin();
  if (!db || !adminConfigured() || !signedIn) {
    return <section className="wrap section admin-page">
      <span className="eyebrow">Vishnu Mangoes</span><h1>Store admin</h1>
      {db && adminConfigured() ? <AdminLogin /> : <p className="page-lead">Owner sign-in is awaiting server setup.</p>}
    </section>;
  }
  const requested = Number((await searchParams).orders ?? 1);
  const page = Number.isSafeInteger(requested) && requested > 0 && requested <= 10000 ? requested : 1;
  const [entries, orders] = await Promise.all([readCatalogue(db), recentOrders(db, page)]);
  return <div className="wrap section admin-page">
    <div className="admin-heading"><div><span className="eyebrow">Vishnu Mangoes</span><h1>Store admin</h1></div><AdminLogout /></div>
    <nav className="catalogue-categories" aria-label="Admin sections"><a href="#orders">Order enquiries</a><a href="#catalogue">Catalogue</a></nav>
    <OrderList rows={orders.rows} page={page} />
    <AdminCatalogue entries={entries} />
  </div>;
}
