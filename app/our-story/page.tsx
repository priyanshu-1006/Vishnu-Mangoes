import type { Metadata } from "next";
import { RouteLink as Link } from "@/components/route-transition";
import { ArrowRight } from "lucide-react";
import { Picture } from "@/components/photo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our story",
  description: "Vishnu Mangoes specialises in Ratnagiri and Devgadh Alphonso mangoes. Explore its fruit and packaging gallery.",
};

export default function StoryPage() {
  return (
    <>
      <section className="page-banner">
        <div className="wrap">
          <span className="eyebrow">Our story</span>
          <h1>Made for mango season</h1>
          <p>{site.position}.</p>
        </div>
      </section>
      <section className="wrap section editorial-grid">
        <Picture className="editorial-photo" photo={{ src: "/images/story/mango-crate.webp", small: "/images/story/mango-crate-640.webp", alt: "Editorial still life of golden mangoes in a wooden crate" }} width={1440} height={960} sizes="(min-width: 820px) 47vw, 92vw" eager />
        <div>
          <h2>For homes and fruit sellers</h2>
          <p>Vishnu Mangoes specialises in Ratnagiri and Devgadh Alphonso mangoes. The shop preview lets you browse mango varieties and compare sample retail boxes and wholesale cartons.</p>
          <p>In the gallery, you can see the fruit, packing and cartons in photos and video shared by Vishnu Mangoes.</p>
          <Link className="button button-primary" href="/gallery">View the gallery <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
