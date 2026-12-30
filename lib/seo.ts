import type { Metadata } from "next";
import { site, siteUrl } from "./site";

export const homeTitle = "Vishnu Mangoes | Alphonso Mangoes & Fresh Fruit in Mumbai";
export const homeDescription = "Vishnu Mangoes is a Mumbai fruit business specialising in Ratnagiri and Devgad Alphonso mangoes. Browse mangoes and seasonal fruit for retail or wholesale and enquire on WhatsApp.";

const mangoImage = {
  src: "/images/hero/sunlit-sliced-mangoes.webp",
  alt: "Freshly sliced golden mango and whole mangoes",
  width: 1120,
  height: 840,
};

type ShareImage = { src: string; alt: string; width?: number; height?: number };

export function pageMetadata({ path, title, description, image = mangoImage, type = "website" }: {
  path: string;
  title: string;
  description: string;
  image?: ShareImage;
  type?: "website" | "profile";
}): Metadata {
  const url = siteUrl(path);
  const shareTitle = path === "/" ? title : `${title} | ${site.name}`;
  const images = [{ url: siteUrl(image.src), alt: image.alt, width: image.width, height: image.height }];
  return {
    title: { absolute: shareTitle },
    description,
    alternates: { canonical: url },
    openGraph: { type, url, title: shareTitle, description, images, siteName: site.name, locale: "en_IN" },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}

export const organizationId = siteUrl("/#organization");

export const organization = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  "@id": organizationId,
  name: site.name,
  alternateName: "Vishnu Mango",
  description: homeDescription,
  url: siteUrl("/"),
  logo: siteUrl("/images/vishnu-mangoes-logo.webp"),
  image: siteUrl(mangoImage.src),
  telephone: `+${site.whatsappNumber}`,
  location: { "@type": "City", name: site.city, containedInPlace: { "@type": "State", name: site.region } },
  contactPoint: { "@type": "ContactPoint", telephone: `+${site.whatsappNumber}`, contactType: "sales", url: `https://wa.me/${site.whatsappNumber}` },
};

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": siteUrl("/#website"),
  name: site.name,
  alternateName: "Vishnu Mango",
  url: siteUrl("/"),
  inLanguage: "en-IN",
  publisher: { "@id": organizationId },
};

export function breadcrumbs(items: { path: string; label: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ path, label }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item: siteUrl(path),
    })),
  };
}
