import { OwnerGallery } from "@/components/gallery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/gallery",
  title: "Mango & Packing Gallery",
  description: "See mangoes, packing sleeves and cartons in photos and videos shared by Vishnu Mangoes.",
});

export default function GalleryPage() {
  return (
    <>
      <section className="page-banner"><div className="wrap"><h1>Gallery</h1><p>Fruit and packing in photos and videos shared by Vishnu Mangoes. Printed carton details are pending verification for the live catalogue.</p></div></section>
      <OwnerGallery />
    </>
  );
}
