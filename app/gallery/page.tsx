import type { Metadata } from "next";
import { OwnerGallery } from "@/components/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "See mangoes, packing sleeves and cartons in photos and videos shared by Vishnu Mangoes.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="page-banner"><div className="wrap"><h1>Gallery</h1><p>Fruit and packing in photos and videos shared by Vishnu Mangoes. Printed carton details are pending verification for the live catalogue.</p></div></section>
      <OwnerGallery />
    </>
  );
}
