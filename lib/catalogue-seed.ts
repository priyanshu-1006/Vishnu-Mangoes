import { catalogueStudioPhoto, type Category, type Photo, type Product, type Variant } from "./catalog";
import photoEntries from "./catalogue-photos.json";
import { alphonsoPackaging } from "./packaging-photos";

const photos = photoEntries as Record<string, Photo>;
const mangoStudioReferences: Partial<Record<string, NonNullable<Photo["reference"]>>> = {
  "ratnagiri-alphonso": { label: "Maharashtra ODOP’s Ratnagiri Alphonso photo", href: "https://testmaitri.mahaitgov.in/PDF/ODOP%20Coffee_Table%20Book_18042024.pdf#page=29" },
  "devgad-alphonso": { label: "Devgad growers’ cooperative photo", href: "https://commons.wikimedia.org/wiki/File:Devgad_Alphonso_Mango_Original_Pic_by_Devgad_Taluka_Mango_Growers_Co-op_Society.jpg" },
  "kerala-happus": { label: "Kerala Alphonso photo by NCB Fruits Pune", href: "https://www.instagram.com/p/Df4ZRI8o1g0/" },
  malavi: { label: "Supplied Malavi reference photo", href: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1k7NmZ3zpJkiwAn7eCJZgGDkEtfaIvCQ1F-ac-l_kAwMb_LFrRQ0RWHHM&s=10" },
  payri: { label: "OECD’s labelled Pairi photo", href: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2012/09/mangoes_g1g15739/9789264128354-en-fr.pdf#page=45" },
  langra: { label: "Langra photo by Salil Kumar Mukherjee", href: "https://commons.wikimedia.org/wiki/File:A_%27Langra%27_mango.jpg" },
  dashehari: { label: "Dashehari photo by Salil Kumar Mukherjee", href: "https://commons.wikimedia.org/wiki/File:%27Dasheri%27_mango_(sliced).jpg" },
  banganapalli: { label: "Banganapalli variety reference photo", href: "https://commons.wikimedia.org/wiki/File:GntMango2.jpg" },
};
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
  const reference = mangoStudioReferences[slug];
  const photo = reference ? catalogueStudioPhoto(slug, name, reference) : photos[slug];
  const packPhotos = ["alphonso", "ratnagiri-alphonso", "devgad-alphonso"].includes(slug) ? alphonsoPackaging : [packaging];
  return {
    id: `m-${slug}`, slug, name, variety, summary, description: summary, searchTerms, category: "mangoes",
    images: photo ? [photo, ...packPhotos] : [], active: true, featured, variants: packs(prefix),
  };
}

const mangoes = [
  mango("ratnagiri-alphonso", "Ratnagiri Alphonso", "Ratnagiri Alphonso", "ra", "Aromatic Alphonso from Ratnagiri, with rich golden flesh.", "hapus happus hafoos konkan alphanso हापूस आम", true),
  mango("devgad-alphonso", "Devgad Alphonso", "Devgad Alphonso", "de", "Fragrant Alphonso from Devgad in the Konkan.", "devgadh deogad hapus happus konkan alphanso", true),
  mango("alphonso", "Alphonso Mangoes", "Alphonso", "al", "Rich, aromatic and smooth golden mangoes.", "hapus happus hafoos alphanso आम", true),
  mango("kerala-happus", "Kerala Happus", "Kerala Happus", "kh", "Ask us about the current Kerala Happus lot.", "kerla kerala hapus hapuz alphonso"),
  mango("malavi", "Malavi Mango", "Malavi", "ma", "Ask us about the current Malavi mango lot.", "malawi malavi मलावी"),
  mango("payri", "Payri Mangoes", "Payri", "py", "Also called Pairi. Compare box sizes and ask about the current lot for aamras.", "pairi paayri payari pairie पायरी आम"),
  mango("langra", "Langra Mangoes", "Langra", "la", "Aromatic mangoes known for green skin even when ripe.", "langda langra langara लंगड़ा"),
  mango("dashehari", "Dashehari Mangoes", "Dashehari", "da", "A slender, fragrant mango with sweet flesh.", "dashari dasheri dusheri dasehri दशहरी"),
  mango("banganapalli", "Banganapalli Mangoes", "Banganapalli", "ba", "Elongated yellow mangoes with gentle sweetness and firm flesh.", "banaganapalle benishan banginapalli safeda"),
];

const fruitEntries = [
  ["apple", "Apple", "सेब", "For sliced snacks, fruit trays and baking. Ask about the apple variety and size in the current lot."],
  ["banana", "Banana", "केला", "For fruit bowls, milkshakes or baking. Tell us when you plan to use them so you can check the ripeness before ordering."],
  ["orange", "Orange", "संतरा", "Serve the segments whole or squeeze them for juice. Ask about the variety and size when enquiring."],
  ["pomegranate", "Pomegranate", "अनार", "Use the jewel-like arils in salads, chaat or drinks. Choose a pack by the weight of the whole fruit."],
  ["guava", "Guava", "अमरूद", "Slice for guava chaat or blend into a drink. Ask whether the current lot has pink or white flesh."],
  ["papaya", "Papaya", "पपीता", "Ripe papaya can be served in slices or cubes. Ask about ripeness and fruit size when ordering by the piece."],
  ["watermelon", "Watermelon", "तरबूज", "A whole fruit to cut into wedges or cubes for sharing. Ask about approximate size before choosing your quantity."],
  ["grapes", "Grapes", "अंगूर", "An easy fruit for snacking and platters. Ask about the grape colour and whether the current variety is seedless."],
  ["pineapple", "Pineapple", "अनानास", "Cut a whole pineapple into rings or chunks for a platter, juice or cooking. Choose the quantity by the piece."],
  ["coconut", "Coconut", "नारियल", "Ask which type is available. Tender coconuts are used for drinking, while mature coconuts are commonly grated for cooking."],
  ["lychee", "Lychee", "लीची", "Peel the outer shell to reach the juicy flesh. The whole fruit is sold by weight.", "litchi"],
  ["sapota", "Sapota / Chikoo", "चीकू", "Soft when ripe, chikoo can be eaten by the spoonful or blended into a milkshake.", "chiku sapodilla"],
  ["pear", "Pear", "नाशपाती", "Slice for a fruit plate or poach for dessert. Ask which pear variety is available if texture matters for your recipe."],
  ["muskmelon", "Muskmelon", "खरबूजा", "A whole melon for chilled wedges or fruit bowls. Ask about approximate fruit size when choosing pieces.", "musk melon cantaloupe"],
  ["strawberry", "Strawberry", "स्ट्रॉबेरी", "For topping desserts, blending into drinks or serving fresh. Ask about the current batch before ordering for an event."],
  ["kiwi", "Kiwi", "कीवी", "Slice for a fruit platter or scoop the flesh straight from the skin. Ask whether green or gold kiwi is available.", "kiwifruit"],
  ["cherry", "Cherry", "चेरी", "Serve fresh or remove the pits for use in a dessert. Check the current lot before ordering a larger pack."],
  ["fig", "Fig", "अंजीर", "Fresh figs can be served halved on a platter or paired with cheese. Ask about ripeness if you plan to serve them on a specific day."],
  ["jamun", "Jamun (Black Plum)", "जामुन", "A dark-skinned fruit often served fresh with a little salt. Jamun has a central seed.", "java plum jambolan"],
  ["avocado", "Avocado", "एवोकाडो", "Slice for salads or mash for a spread. Ask about the current ripeness if you need avocados ready for a specific day."],
  ["dragon-fruit", "Dragon Fruit", "ड्रैगन फ्रूट", "Scoop the flesh into a fruit bowl or slice it for serving. Ask which flesh colour is available.", "pitaya pitahaya"],
];

const fruits = fruitEntries.map(([slug, name, hindi, summary, keywords]): Product => {
  const byPiece = ["coconut", "watermelon", "pineapple", "papaya", "muskmelon"].includes(slug);
  return {
    id: `f-${slug}`, slug, name, hindi, variety: name, category: "fruit" satisfies Category,
    summary,
    description: `${summary} Compare retail and wholesale packs and confirm the current price with Vishnu Mangoes on WhatsApp.`,
    searchTerms: keywords ?? "", images: [catalogueStudioPhoto(slug, name)],
    active: true, featured: false,
    variants: [
      { id: `${slug}-retail`, channel: "retail", label: byPiece ? "1 piece" : "1 kg", pricePaise: null, active: true },
      { id: `${slug}-wholesale`, channel: "wholesale", label: byPiece ? "10 pieces" : "5 kg", pricePaise: null, active: true },
    ],
  };
});

export const initialProducts: readonly Product[] = [...mangoes, ...fruits];
