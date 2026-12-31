import type { Category } from "@/lib/catalog";
import { collections } from "@/lib/collections";

export function CatalogueBanner({ collection }: { collection?: Category } = {}) {
  const details = collection && collections[collection];
  return (
    <section className="page-banner">
      <div className="wrap">
        <span className="eyebrow">Retail and wholesale</span>
        <h1>{details ? details.title : "Shop mangoes and fruit"}</h1>
        <p>{details ? details.description : "Browse Ratnagiri and Devgad Alphonso mangoes, other Indian varieties and seasonal fruit from our Mumbai catalogue. Send your selection as one WhatsApp enquiry."}</p>
      </div>
    </section>
  );
}
