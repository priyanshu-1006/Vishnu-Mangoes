import type { Category } from "./catalog";

export const collections = {
  mangoes: {
    label: "Mangoes",
    title: "Alphonso & Other Mangoes in Mumbai",
    description: "Compare Ratnagiri and Devgad Alphonso, Payri, Langra and Dashehari mangoes. Browse retail boxes and wholesale cartons from Vishnu Mangoes in Mumbai.",
    guideHeading: "Choosing a mango box or carton",
    guide: [
      "Start with the variety. The Ratnagiri and Devgad listings show the two Alphonso origins separately, so you can ask for the origin you prefer. Compare packs for Payri, Langra and Dashehari, and see reference photos where available.",
      "For home or gifting, compare the retail boxes on each product page. For a shop, event or resale, select Wholesale to see larger cartons. The Mumbai team confirms the current lot, ripeness, final price and delivery options on WhatsApp.",
    ],
  },
  fruit: {
    label: "Other fruit",
    title: "Seasonal Fruit in Mumbai",
    description: "Browse apples, bananas, pomegranates, guavas and other seasonal fruit from Vishnu Mangoes in Mumbai. Compare retail quantities and wholesale packs.",
    guideHeading: "Comparing fruit quantities",
    guide: [
      "Check the unit on each product page before you add it to your cart. Some fruit is offered by weight and some by the piece. Use Retail for smaller quantities or Wholesale to see the pack sizes listed for larger enquiries.",
      "You can put fruit and mangoes in the same cart and send one enquiry. When a product shows Ask for price, the Mumbai team confirms the current rate, quantity and delivery options on WhatsApp.",
    ],
  },
} satisfies Record<Category, { label: string; title: string; description: string; guideHeading: string; guide: string[] }>;
