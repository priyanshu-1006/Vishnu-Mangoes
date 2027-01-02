import { RouteLink as Link } from "./route-transition";
import { ArrowRight, ImageIcon } from "lucide-react";
import { availableVariants, priceRange, productHref, type Channel, type Product } from "@/lib/catalog";
import { Picture } from "./photo";
import { DeferredPicture } from "./deferred-picture";
import { CatalogueFrame } from "./catalogue-frame";

export function ProductCard({ product, channel, showPrice = false, deferImage = false }: { product: Product; channel?: Channel; showPrice?: boolean; deferImage?: boolean }) {
  const href = productHref(product, channel);
  const variants = availableVariants(product, channel ?? "retail");
  const image = product.images[0];
  const photo = image?.small && !image.mobile ? { ...image, mobile: { src: image.small, width: 640 } } : image;
  const CardPicture = deferImage ? DeferredPicture : Picture;
  const priced = variants.filter((variant) => variant.pricePaise !== null);
  const min = priced.length ? Math.min(...priced.map((variant) => variant.pricePaise!)) : null;
  const max = priced.length ? Math.max(...priced.map((variant) => variant.maxPricePaise ?? variant.pricePaise!)) : null;
  return (
    <article className="product-card">
      <CatalogueFrame hasPhoto={Boolean(photo)} finished={photo?.studioIllustration}>
        <Link className="card-image-link" href={href} prefetch={false} aria-label={`View ${product.name}${photo ? "" : ", photo pending"}`}>
          {photo ? <CardPicture className="card-image" photo={photo} sizes="(min-width: 1440px) 424px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" /> : <MissingPhoto className="card-image" />}
        </Link>
      </CatalogueFrame>
      <div className="card-copy">
        <h3>{product.name}</h3>
        {product.hindi && <p className="fruit-hindi" lang="hi">{product.hindi}</p>}
        <p>{product.summary}</p>
        {showPrice && <p className="card-price">{!product.active || !variants.length ? "Currently unavailable" : priceRange(min, max)}</p>}
        <Link className="button button-outline card-button" href={href} prefetch={false}>{variants.length > 0 ? "Choose options" : "View product"}<ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}

export function MissingPhoto({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return <div className={`missing-photo ${className}`}><ImageIcon aria-hidden="true" size={compact ? 18 : 28} />{!compact && <span>Photo pending</span>}</div>;
}
