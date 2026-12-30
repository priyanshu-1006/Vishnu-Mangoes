import { RouteLink as Link } from "./route-transition";
import { ArrowRight } from "lucide-react";
import { availableVariants, money, productHref, type Channel, type Product } from "@/lib/catalog";
import { Picture } from "./photo";
import { DeferredPicture } from "./deferred-picture";

export function ProductCard({ product, channel, showPrice = false, deferImage = false }: { product: Product; channel?: Channel; showPrice?: boolean; deferImage?: boolean }) {
  const href = productHref(product, channel);
  const variants = availableVariants(product, channel ?? "retail");
  const image = product.images[0];
  const photo = image.small ? { ...image, mobile: { src: image.small, width: 640 } } : image;
  const CardPicture = deferImage ? DeferredPicture : Picture;
  return (
    <article className="product-card">
      <Link className="card-image-link" href={href} prefetch={false} aria-label={`View ${product.name}`}>
        <CardPicture className="card-image" photo={photo} sizes="(min-width: 1440px) 424px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" />
      </Link>
      <div className="card-copy">
        <h3>{product.name}</h3>
        <p>{product.summary}</p>
        {showPrice && variants.length > 0 && <p className="card-price">Demo from {money(Math.min(...variants.map((variant) => variant.pricePaise)))}</p>}
        <Link className="button button-outline card-button" href={href} prefetch={false}>{variants.length > 0 ? "Choose options" : "View product"}<ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}
