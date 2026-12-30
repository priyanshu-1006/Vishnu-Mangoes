import { site } from "@/lib/site";
import { Picture } from "./photo";
import { RouteLink as Link } from "./route-transition";

const logo = "/images/vishnu-mangoes-logo.webp";

export function BrandLogo({ className, decorative = false }: { className: string; decorative?: boolean }) {
  return (
    <Picture
      className={className}
      photo={{ src: logo, alt: decorative ? "" : site.name }}
      width={256}
      height={256}
      sizes={decorative ? "220px" : "96px"}
      eager
    />
  );
}

export function Brand({ showName = false }: { showName?: boolean }) {
  return (
    <Link className="wordmark" href="/" prefetch={false}>
      <BrandLogo className="brand-logo" decorative={showName} />
      {showName && <span className="brand-type"><span>Vishnu</span>{" "}<span>Mangoes</span></span>}
    </Link>
  );
}
