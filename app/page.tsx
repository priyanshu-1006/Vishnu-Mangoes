import { RouteLink as Link } from "@/components/route-transition";
import { cache, Suspense, type CSSProperties } from "react";
import { ArrowRight, Boxes, Gift, Leaf, MapPin, Phone, ShoppingBag } from "lucide-react";
import { DeferredPicture } from "@/components/deferred-picture";
import { BrandLogo } from "@/components/brand";
import { ProductCard } from "@/components/product-card";
import { CatalogueFrame } from "@/components/catalogue-frame";
import { SpotlightLink } from "@/components/spotlight-link";
import { StructuredData } from "@/components/structured-data";
import { isBrowsable, productHref } from "@/lib/catalog";
import { featuredProducts, readCatalogue } from "@/lib/catalogue-server";
import { databaseOrNull } from "@/lib/database";
import { homeDescription, homeTitle, organization, pageMetadata, website } from "@/lib/seo";
import { site } from "@/lib/site";

const shortcuts = [
  { href: "#shop-mangoes", label: "Explore varieties", Icon: Leaf },
  { href: "/packaging", label: "Packaging options", Icon: Gift },
  { href: "/contact", label: "Contact us", Icon: Phone },
];
const heroAccent = "Konkan.";
const homeCatalogue = cache(async () => (await readCatalogue(databaseOrNull())).map(({ product }) => product));

export const revalidate = 1800;
export const metadata = pageMetadata({ path: "/", title: homeTitle, description: homeDescription });

function ShoppingPaths({ theme }: { theme: "dark" | "light" }) {
  return (
    <section className={`shopping-paths section theme-${theme}-only`} aria-labelledby={`shopping-paths-${theme}`}>
      <div className="wrap">
        <div className="section-heading paths-heading"><div><h2 id={`shopping-paths-${theme}`}>Shop your way</h2><p>Browse mangoes and seasonal fruit from our Mumbai business, for home or wholesale.</p></div></div>
        <div className="shopping-grid">
          <SpotlightLink className="shopping-option retail-option" href="/shop">
            <span className="shopping-icon"><ShoppingBag size={24} aria-hidden="true" /></span>
            <span className="shopping-option-copy"><strong>Retail fruit</strong><span>Smaller boxes for home and gifting.</span></span>
            <ArrowRight className="shopping-arrow" size={22} aria-hidden="true" />
          </SpotlightLink>
          <SpotlightLink className="shopping-option wholesale-option" href="/shop?channel=wholesale">
            <span className="shopping-icon"><Boxes size={24} aria-hidden="true" /></span>
            <span className="shopping-option-copy"><strong>Wholesale fruit</strong><span>Larger packs for shops and events.</span></span>
            <ArrowRight className="shopping-arrow" size={22} aria-hidden="true" />
          </SpotlightLink>
        </div>
      </div>
    </section>
  );
}

async function FeaturedSelection() {
  const products = featuredProducts(await homeCatalogue());
  return products.length ? (
    <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} deferImage />)}</div>
  ) : <p className="muted">Explore the catalogue for our current selection.</p>;
}

async function AlphonsoSelection() {
  const products = (await homeCatalogue()).filter(isBrowsable);
  const photo = products.find(({ slug }) => slug === "alphonso")?.images[0];
  const origins = ["ratnagiri-alphonso", "devgad-alphonso"].flatMap((slug) => {
    const product = products.find((item) => item.slug === slug);
    return product ? [product] : [];
  });

  return (
    <section className="section origin-section" aria-labelledby="origin-title">
      <div className="wrap origin-grid">
        <div className="origin-story">
          <p className="eyebrow"><MapPin size={15} aria-hidden="true" /> Maharashtra’s Konkan coast</p>
          <h2 id="origin-title">Know your Alphonso</h2>
          <p>Ratnagiri and Devgad are two origins for the Alphonso mango, also called Hapus. Compare their boxes and ask our Mumbai team about the current lot.</p>
          <Link className="button button-primary" href="/shop/mangoes">Explore mango varieties <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        {photo && <CatalogueFrame hasPhoto>
          <DeferredPicture className="origin-photo" photo={photo} sizes="(min-width: 900px) 42vw, 92vw" />
        </CatalogueFrame>}
        {origins.length > 0 && <div className="origin-links">
          {origins.map((product) => (
            <SpotlightLink className="origin-link" href={productHref(product)} key={product.id} prefetch={false}>
              <strong>{product.name}</strong>
              <span>{product.summary}</span>
              <ArrowRight size={21} aria-hidden="true" />
            </SpotlightLink>
          ))}
        </div>}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <StructuredData data={[website, organization]} />
      <section className="hero home-hero" aria-labelledby="hero-title">
        <div className="hero-scene theme-dark-only" aria-hidden="true">
          <div className="hero-backdrop" />
          <div className="hero-gradient" />
          <div className="hero-fruit" />
        </div>
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">{site.position}</p>
            <h1 id="hero-title">
              <span className="theme-dark-only">
                Alphonso from<br />the{" "}
                <em className="hero-accent">
                  <span className="sr-only">{heroAccent}</span>
                  <span className="hero-typed" aria-hidden="true">
                    {[...heroAccent].map((letter, index) => (
                      <span className="hero-letter" key={index} style={{ "--letter-index": index } as CSSProperties}>{letter}</span>
                    ))}
                  </span>
                </em>
              </span>
              <span className="theme-light-only">The Alphonso<br />season.</span>
            </h1>
            <p className="hero-lead theme-dark-only">Explore Ratnagiri and Devgad Hapus, plus seasonal Indian mangoes for home, gifting and wholesale.</p>
            <p className="hero-lead theme-light-only">Golden, aromatic Hapus from Ratnagiri and Devgad. Choose your variety and box size with our Mumbai team.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/shop" prefetch={false}>Shop mangoes <ArrowRight size={19} aria-hidden="true" /></Link>
              <Link className="hero-secondary theme-dark-only" href="#shop-mangoes">Explore our varieties</Link>
              <Link className="hero-secondary theme-light-only" href="/shop?channel=wholesale">Browse wholesale</Link>
            </div>
          </div>
          <div className="sunlit-hero-art theme-light-only" aria-hidden="true" />
        </div>
      </section>

      <div className="shortcut-band theme-dark-only">
        <nav className="wrap shortcut-links" aria-label="Explore Vishnu Mangoes">
          {shortcuts.map(({ href, label, Icon }) => <Link href={href} key={href} prefetch={false}><Icon size={26} strokeWidth={1.55} aria-hidden="true" />{label}</Link>)}
        </nav>
      </div>

      <ShoppingPaths theme="light" />

      <section className="section featured" id="shop-mangoes" aria-labelledby="featured-title">
        <div className="wrap">
          <div className="section-heading">
            <div><span className="eyebrow">Seasonal selection</span><h2 id="featured-title">Featured fruit</h2></div>
            <Link className="text-link" href="/shop">View all <ArrowRight size={19} aria-hidden="true" /></Link>
          </div>
          <Suspense fallback={<div className="product-grid" aria-label="Loading featured fruit">{[0, 1, 2].map((i) => <div key={i} className="skeleton card-image" />)}</div>}><FeaturedSelection /></Suspense>
        </div>
      </section>

      <ShoppingPaths theme="dark" />
      <Suspense><AlphonsoSelection /></Suspense>

      <section className="story-split theme-dark-only" aria-labelledby="story-title">
        <DeferredPicture className="story-image" photo={{ src: "/images/story/mango-crate.webp", small: "/images/story/mango-crate-640.webp", mobile: { src: "/images/story/mango-crate-640.webp", width: 640 }, alt: "Golden mangoes nestled in a wooden crate on linen" }} width={1440} height={960} sizes="(min-width: 768px) 54vw, 100vw" />
        <div className="story-copy">
          <h2 id="story-title">Made for<br className="story-break" /> mango season</h2>
          <p>Explore mango varieties, compare packs and see fruit packing shared by Vishnu Mangoes.</p>
          <Link className="button button-primary" href="/our-story">Discover more <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="daylight-story section theme-light-only" aria-labelledby="packing-title">
        <div className="wrap daylight-story-inner">
          <DeferredPicture className="daylight-story-photo" photo={{
            src: "/images/gallery/sleeved-mangoes.webp",
            small: "/images/gallery/sleeved-mangoes-640.webp",
            alt: "Mangoes in yellow protective sleeves inside an open carton",
          }} width={1200} height={540} sizes="(min-width: 768px) 52vw, 100vw" />
          <div className="daylight-story-copy">
            <h2 id="packing-title">A look inside the box</h2>
            <p>See photos and videos of mangoes, sleeves and boxes shared by Vishnu Mangoes.</p>
            <Link className="button button-outline" href="/gallery">Explore the gallery <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="closing">
        <BrandLogo className="closing-mark" decorative />
        <div className="wrap">
          <h2>Ready for mango season?</h2>
          <Link className="button button-primary" href="/shop">Explore the shop <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
