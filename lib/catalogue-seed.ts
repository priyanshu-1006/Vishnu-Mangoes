import type { Category, Photo, Product, Variant } from "./catalog";
import photoEntries from "./catalogue-photos.json";

const photos = photoEntries as Record<string, Photo>;
const packaging: Photo = {
  src: "/images/story/packaging-detail.webp",
  small: "/images/story/packaging-detail-640.webp",
  alt: "Example mango carton with protective paper dividers",
};

function packs(prefix: string): Variant[] {
  return [
    { id: `${prefix}-r6`, channel: "retail", label: "6-mango box" },
    { id: `${prefix}-r12`, channel: "retail", label: "12-mango box" },
    { id: `${prefix}-w24`, channel: "wholesale", label: "24-mango carton" },
    { id: `${prefix}-w48`, channel: "wholesale", label: "48-mango carton" },
  ].map((variant) => ({ ...variant, pricePaise: null, active: true }) as Variant);
}

function mango(slug: string, name: string, variety: string, prefix: string, summary: string, searchTerms: string, featured = false): Product {
  const photo = photos[slug];
  return {
    id: `m-${slug}`, slug, name, variety, summary, description: summary, searchTerms, category: "mangoes",
    images: photo ? [photo, packaging] : [], active: true, featured, variants: packs(prefix),
  };
}

const mangoes = [
  mango("ratnagiri-alphonso", "Ratnagiri Alphonso", "Ratnagiri Alphonso", "ra", "Aromatic Alphonso from Ratnagiri, with rich golden flesh.", "hapus happus hafoos konkan alphanso हापूस आम", true),
  mango("devgad-alphonso", "Devgad Alphonso", "Devgad Alphonso", "de", "Fragrant Alphonso from Devgad in the Konkan.", "devgadh deogad hapus happus konkan alphanso", true),
  mango("alphonso", "Alphonso Mangoes", "Alphonso", "al", "Rich, aromatic and smooth golden mangoes.", "hapus happus hafoos alphanso आम"),
  mango("kerala-happus", "Kerala Happus", "Kerala Happus", "kh", "Ask us about the current Kerala Happus lot.", "kerla kerala hapus hapuz alphonso"),
  mango("malavi", "Malavi Mango", "Malavi", "ma", "Ask us about the current Malavi mango lot.", "malawi malavi मलावी"),
  mango("kesar", "Kesar Mangoes", "Kesar", "ke", "Fragrant mangoes with saffron-coloured flesh.", "kesr kesar saffron aamras केसर", true),
  mango("langra", "Langra Mangoes", "Langra", "la", "Aromatic mangoes known for green skin even when ripe.", "langda langra langara लंगड़ा"),
  mango("dashehari", "Dashehari Mangoes", "Dashehari", "da", "A slender, fragrant mango with sweet flesh.", "dashari dasheri dusheri dasehri दशहरी"),
  mango("banganapalli", "Banganapalli Mangoes", "Banganapalli", "ba", "Elongated yellow mangoes with gentle sweetness and firm flesh.", "banaganapalle benishan banginapalli safeda"),
];

const fruitEntries = [
  ["apple", "Apple", "सेब"], ["banana", "Banana", "केला"], ["orange", "Orange", "संतरा"],
  ["pomegranate", "Pomegranate", "अनार"], ["guava", "Guava", "अमरूद"], ["papaya", "Papaya", "पपीता"],
  ["watermelon", "Watermelon", "तरबूज"], ["grapes", "Grapes", "अंगूर"], ["pineapple", "Pineapple", "अनानास"],
  ["coconut", "Coconut", "नारियल"], ["lychee", "Lychee", "लीची", "litchi"],
  ["sapota", "Sapota / Chikoo", "चीकू", "chiku sapodilla"], ["pear", "Pear", "नाशपाती"],
  ["muskmelon", "Muskmelon", "खरबूजा", "musk melon cantaloupe"], ["strawberry", "Strawberry", "स्ट्रॉबेरी"],
  ["kiwi", "Kiwi", "कीवी", "kiwifruit"], ["cherry", "Cherry", "चेरी"], ["fig", "Fig", "अंजीर"],
  ["jamun", "Jamun (Black Plum)", "जामुन", "java plum jambolan"], ["avocado", "Avocado", "एवोकाडो"],
  ["dragon-fruit", "Dragon Fruit", "ड्रैगन फ्रूट", "pitaya pitahaya"],
];

const fruits = fruitEntries.map(([slug, name, hindi, keywords]): Product => {
  const byPiece = ["coconut", "watermelon", "pineapple", "papaya", "muskmelon"].includes(slug);
  return {
    id: `f-${slug}`, slug, name, hindi, variety: name, category: "fruit" satisfies Category,
    summary: "Available to enquire in retail and wholesale packs.",
    description: `Choose a retail or wholesale quantity of ${name.toLowerCase()}. Vishnu Mangoes confirms the current lot and rate on WhatsApp.`,
    searchTerms: keywords ?? "", images: photos[slug] ? [photos[slug]] : [],
    active: true, featured: false,
    variants: [
      { id: `${slug}-retail`, channel: "retail", label: byPiece ? "1 piece" : "1 kg", pricePaise: null, active: true },
      { id: `${slug}-wholesale`, channel: "wholesale", label: byPiece ? "10 pieces" : "5 kg", pricePaise: null, active: true },
    ],
  };
});

export const initialProducts: readonly Product[] = [...mangoes, ...fruits];
