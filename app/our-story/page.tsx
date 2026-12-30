import { RouteLink as Link } from "@/components/route-transition";
import { ArrowRight } from "lucide-react";
import { DeferredPicture } from "@/components/deferred-picture";
import { Picture } from "@/components/photo";
import { pageMetadata } from "@/lib/seo";
import { owner, site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/our-story",
  title: "Our Story | Mumbai Alphonso Mango Specialist",
  description: "Meet Nanhe Lal Chaurasiya, owner of Mumbai-based Vishnu Mangoes, and learn about its Ratnagiri and Devgad Alphonso mangoes, retail packs and wholesale fruit.",
});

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
          <p>Based in Mumbai, Vishnu Mangoes specialises in Ratnagiri and Devgadh Alphonso mangoes. Browse mango varieties and seasonal fruit for retail and wholesale.</p>
          <p>In the gallery, you can see the fruit, packing and cartons in photos and video shared by Vishnu Mangoes.</p>
          <Link className="button button-primary" href="/gallery">View the gallery <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="owner-section" aria-labelledby="meet-the-owner">
        <div className="wrap section owner-grid">
          <DeferredPicture className="owner-portrait" photo={owner.photo} sizes="(min-width: 820px) 360px, 88vw" />
          <div className="owner-copy">
            <p className="eyebrow">Meet the owner</p>
            <h2 id="meet-the-owner">{owner.name}</h2>
            <p>{owner.name} owns Vishnu Mangoes, a Mumbai business specialising in Ratnagiri and Devgad Alphonso mangoes and supplying fruit for retail and wholesale.</p>
            <Link className="button button-primary" href={owner.path}>View the owner profile <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
