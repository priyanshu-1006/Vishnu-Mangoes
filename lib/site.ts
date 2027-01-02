export const site = {
  name: "Vishnu Mangoes",
  url: "https://www.vishnumangoes.in",
  city: "Mumbai",
  region: "Maharashtra",
  position: "Mumbai’s Ratnagiri & Devgad Alphonso specialist",
  whatsappNumber: "919892142473",
  whatsappDisplay: "+91 98921 42473",
} as const;

export const owner = {
  name: "Nanhe Lal Chaurasiya",
  path: "/our-story/nanhe-lal-chaurasiya",
  facebook: "https://www.facebook.com/nanhelal.chaurasiya.56",
  photo: {
    src: "/images/story/nanhe-lal-chaurasiya.webp",
    small: "/images/story/nanhe-lal-chaurasiya-640.webp",
    width: 960,
    height: 1200,
    alt: "Nanhe Lal Chaurasiya, owner of Vishnu Mangoes in Mumbai",
  },
} as const;

export function siteUrl(path: string) {
  return new URL(path, site.url).href;
}

export function whatsappLink(message?: string) {
  return `https://wa.me/${site.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
