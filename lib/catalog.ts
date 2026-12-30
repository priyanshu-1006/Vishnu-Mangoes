export type Channel = "retail" | "wholesale";

export interface Photo {
  src: string;
  alt: string;
  small?: string;
  medium?: { src: string; width: number };
  mobile?: { src: string; width: number; compact?: { src: string; width: number } };
}

export interface Variant {
  id: string;
  channel: Channel;
  label: string;
  pricePaise: number;
  active: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  variety: string;
  summary: string;
  description: string;
  searchTerms: string;
  images: readonly Photo[];
  active: boolean;
  variants: readonly Variant[];
}

const packaging: Photo = {
  src: "/images/story/packaging-detail.webp",
  small: "/images/story/packaging-detail-640.webp",
  alt: "Illustrative kraft mango box with protective paper dividers",
};

const catalog: readonly Product[] = [
  {
    id: "m-alphonso",
    slug: "alphonso",
    name: "Alphonso Mangoes",
    variety: "Alphonso",
    summary: "Rich, aromatic and irresistibly smooth.",
    description: "Deep golden flesh, a distinctive perfume and a smooth texture make Alphonso a favourite for slicing, sharing or serving with dessert.",
    searchTerms: "hapus hafoos ratnagiri devgadh devgad konkan",
    images: [{ src: "/images/products/alphonso.webp", small: "/images/products/alphonso-640.webp", alt: "Illustrative basket of golden Alphonso-style mangoes with green leaves" }, packaging],
    active: true,
    variants: [
      { id: "al-r6", channel: "retail", label: "6-mango box", pricePaise: 65000, active: true },
      { id: "al-r12", channel: "retail", label: "12-mango box", pricePaise: 120000, active: true },
      { id: "al-w24", channel: "wholesale", label: "24-mango carton", pricePaise: 220000, active: true },
      { id: "al-w48", channel: "wholesale", label: "48-mango carton", pricePaise: 420000, active: true },
    ],
  },
  {
    id: "m-kesar",
    slug: "kesar",
    name: "Kesar Mangoes",
    variety: "Kesar",
    summary: "Sweet, fragrant and full of flavour.",
    description: "A fragrant variety with saffron-coloured flesh. Slice it as it is or blend it into aamras when you want the mango flavour to lead.",
    searchTerms: "saffron aamras",
    images: [{ src: "/images/products/kesar.webp", small: "/images/products/kesar-640.webp", alt: "Illustrative basket of Kesar-style mangoes with saffron and green skin" }, packaging],
    active: true,
    variants: [
      { id: "ke-r6", channel: "retail", label: "6-mango box", pricePaise: 48000, active: true },
      { id: "ke-r12", channel: "retail", label: "12-mango box", pricePaise: 90000, active: true },
      { id: "ke-w24", channel: "wholesale", label: "24-mango carton", pricePaise: 168000, active: true },
      { id: "ke-w48", channel: "wholesale", label: "48-mango carton", pricePaise: 320000, active: true },
    ],
  },
  {
    id: "m-banganapalli",
    slug: "banganapalli",
    name: "Banganapalli Mangoes",
    variety: "Banganapalli",
    summary: "Mildly sweet with a refreshing taste.",
    description: "An elongated yellow mango with a gentle sweetness and firm flesh that slices neatly for a fruit platter or a summer salad.",
    searchTerms: "banaganapalle benishan safeda",
    images: [{ src: "/images/products/banganapalli.webp", small: "/images/products/banganapalli-640.webp", alt: "Illustrative basket of elongated yellow Banganapalli-style mangoes" }, packaging],
    active: true,
    variants: [
      { id: "ba-r6", channel: "retail", label: "6-mango box", pricePaise: 42000, active: true },
      { id: "ba-r12", channel: "retail", label: "12-mango box", pricePaise: 80000, active: true },
      { id: "ba-w24", channel: "wholesale", label: "24-mango carton", pricePaise: 145000, active: true },
      { id: "ba-w48", channel: "wholesale", label: "48-mango carton", pricePaise: 280000, active: true },
    ],
  },
];

export const products = catalog.filter((product) => product.active);

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function channelFrom(value?: string): Channel {
  return value === "wholesale" ? "wholesale" : "retail";
}

export function availableVariants(product: Product, channel: Channel) {
  return product.variants.filter((variant) => variant.active && variant.channel === channel);
}

export function searchProducts(query: string, channel?: Channel) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((product) => {
    const text = [product.name, product.summary, product.description, product.searchTerms].join(" ").toLowerCase();
    return terms.every((term) => text.includes(term)) && (!channel || availableVariants(product, channel).length > 0);
  });
}

const moneyFormat = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function money(paise: number) {
  return moneyFormat.format(paise / 100);
}

export function productHref(product: Product, channel?: Channel) {
  return `/shop/${product.slug}${channel === "wholesale" ? "?channel=wholesale" : ""}`;
}
