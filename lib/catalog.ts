export type Channel = "retail" | "wholesale";
export type Category = "mangoes" | "fruit";

export interface Photo {
  src: string;
  alt: string;
  studioIllustration?: boolean;
  reference?: { href: string; label: string };
  width?: number;
  height?: number;
  credit?: { author: string; source: string; license: string; licenseUrl?: string };
  small?: string;
  medium?: { src: string; width: number };
  mobile?: { src: string; width: number; compact?: { src: string; width: number } };
}

export function catalogueStudioPhoto(slug: string, name: string, reference?: Photo["reference"]): Photo {
  return {
    src: `/images/catalogue/studio/${slug}.webp`,
    small: `/images/catalogue/studio/${slug}-640.webp`,
    alt: `Catalogue illustration of ${name}`,
    studioIllustration: true,
    reference,
    width: 960,
    height: 720,
  };
}

export interface Variant {
  id: string;
  channel: Channel;
  label: string;
  pricePaise: number | null;
  maxPricePaise?: number | null;
  active: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  hindi?: string;
  variety: string;
  category: Category;
  summary: string;
  description: string;
  searchTerms: string;
  images: readonly Photo[];
  active: boolean;
  featured: boolean;
  variants: readonly Variant[];
}

export const quantityLimit = 99;
export const cartLineLimit = 60;
export type CartLine = { variantId: string; quantity: number };

export function validQuantity(quantity: unknown): quantity is number {
  return typeof quantity === "number" && Number.isInteger(quantity) && quantity >= 1 && quantity <= quantityLimit;
}

export function channelFrom(value?: string): Channel {
  return value === "wholesale" ? "wholesale" : "retail";
}

export function categoryFrom(value?: string | string[]): Category | undefined {
  return value === "mangoes" || value === "fruit" ? value : undefined;
}

export function collectionHref(category?: Category) {
  return category ? `/shop/${category}` : "/shop";
}

export function isBrowsable(product: Product) {
  return product.active && product.variants.some(({ active }) => active);
}

export function availableVariants(product: Product, channel: Channel) {
  return product.variants.filter((variant) => variant.active && variant.channel === channel);
}

export function searchableProducts(products: readonly Product[], query: string, channel?: Channel) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return products.filter((product) => {
    const text = [product.name, product.hindi, product.summary, product.searchTerms].join(" ").toLowerCase();
    return terms.every((term) => text.includes(term)) && (!channel || availableVariants(product, channel).length > 0);
  });
}

export function findCartVariant(products: readonly Product[], variantId: string) {
  for (const product of products) {
    const variant = product.variants.find((item) => item.id === variantId);
    if (variant) return { product, variant };
  }
  return undefined;
}

const moneyFormat = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 2,
});

export function money(paise: number) {
  return moneyFormat.format(paise / 100);
}

export function priceRange(min: number | null, max: number | null | undefined = min) {
  if (min === null) return "Ask for price";
  return max != null && max !== min ? `${money(min)}–${money(max)}` : money(min);
}

export function productHref(product: Product, channel?: Channel) {
  return `/shop/${product.slug}${channel === "wholesale" ? "?channel=wholesale" : ""}`;
}
