import { alphonsoPackaging } from "./packaging-photos";
import { alphonso } from "./catalogue-photos.json";
import { catalogueStudioPhoto, type Photo } from "./catalog";

type Guide = {
  slug: string;
  title: string;
  description: string;
  photo: Photo;
  sections: readonly { heading: string; body: string }[];
  links: readonly { href: string; label: string }[];
  source?: { href: string; label: string };
};

export const mangoGuides: readonly Guide[] = [
  {
    slug: "ratnagiri-vs-devgad-alphonso",
    title: "Ratnagiri and Devgad Alphonso: what to ask before you buy",
    description: "Both are sold as Alphonso or Hapus. Here’s how to compare origin, ripeness and box size when ordering in Mumbai.",
    photo: alphonso,
    sections: [
      { heading: "Start with the growing origin", body: "Ratnagiri and Devgad are distinct growing areas on Maharashtra’s Konkan coast. Both names appear on Alphonso listings. If you have a preferred origin, ask where the current batch was grown and whether the carton carries the grower or packing details." },
      { heading: "Plan when you’ll serve the fruit", body: "For guests arriving this weekend, ask how many mangoes in the box are ready to eat. For a gift travelling across the city, confirm the fruit is firm enough for the journey and when the recipient should check it." },
      { heading: "Compare the same quantity", body: "Select a pack by fruit count and ask what size range is available in that lot. Confirm the quoted price for that pack and whether delivery is included before ordering." },
    ],
    links: [
      { href: "/shop/ratnagiri-alphonso", label: "Browse Ratnagiri Alphonso" },
      { href: "/shop/devgad-alphonso", label: "Browse Devgad Alphonso" },
    ],
    source: { href: "https://apeda.gov.in/sites/default/files/files_universal_page/2024-05/Mango_brochure.pdf#page=7", label: "APEDA guide to Indian mangoes" },
  },
  {
    slug: "choose-an-alphonso-box",
    title: "How to choose an Alphonso mango box",
    description: "See how Alphonso is packed and compare smaller retail boxes with larger wholesale cartons.",
    photo: alphonsoPackaging[0],
    sections: [
      { heading: "Pick a count for the occasion", body: "For a first order, compare the six- and twelve-mango options on the Alphonso listing. For a shop, a gathering or resale, switch to Wholesale to see carton sizes. Tell us your required date and total quantity so we can confirm available packs." },
      { heading: "Ask how the fruit is packed", body: "The photographs show open boxes, protective material and stacked cartons used for packing. Ask what packaging is available for your order, especially if it will travel or be sent as a gift." },
      { heading: "Confirm the details together", body: "Once you’ve selected a pack, send your enquiry from the cart on WhatsApp. Confirm fruit count, ripeness, final price and pickup or delivery details before you commit." },
    ],
    links: [
      { href: "/shop/alphonso", label: "Compare Alphonso packs" },
      { href: "/packaging", label: "View Alphonso packaging photos" },
    ],
  },
  {
    slug: "payri-mango-for-aamras",
    title: "Payri mangoes for aamras",
    description: "What to check when buying Payri, also called Pairi, for a bowl of fresh aamras.",
    photo: catalogueStudioPhoto("payri", "Payri Mangoes"),
    sections: [
      { heading: "Look for both spellings", body: "Payri is commonly written Pairi. The National Horticulture Board lists Pairi among varieties grown in Maharashtra. Use either spelling in the shop search to bring up the same listing." },
      { heading: "Order for the day you’ll make it", body: "Ask the seller about the ripeness of the current batch and how many mangoes will be ready on the day you need them. If you’re serving a group, confirm the fruit size and pack count before ordering." },
      { heading: "Taste as you go", body: "Scoop or press the pulp from the fruit, then blend or whisk until smooth. Taste a spoonful before deciding whether to add anything. If you prefer a mix of varieties, ask which Alphonso and Payri packs are available at the same time." },
    ],
    links: [
      { href: "/shop/payri", label: "View Payri Mangoes" },
      { href: "/shop/mangoes", label: "Explore the mango collection" },
    ],
    source: { href: "https://nhb.gov.in/report_files/mango/mango.htm", label: "National Horticulture Board mango varieties" },
  },
];

export function guideHref(slug: string) {
  return `/blog/${slug}`;
}
