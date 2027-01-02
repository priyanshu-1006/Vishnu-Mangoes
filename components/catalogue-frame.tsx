import type { ReactNode } from "react";
import { DeferredPicture } from "./deferred-picture";
import { BrandLogo } from "./brand";

const backdrop = {
  src: "/images/catalogue/vishnu-orchard-set.webp",
  alt: "",
  width: 720,
  height: 900,
};

export function CatalogueFrame({ children, hasPhoto, finished = false }: { children: ReactNode; hasPhoto: boolean; finished?: boolean }) {
  return (
    <div className="catalogue-frame" data-photo={hasPhoto} data-studio={finished}>
      {!finished && <DeferredPicture className="catalogue-set" photo={backdrop} sizes="(min-width: 640px) 42vw, 92vw" />}
      {children}
      {!finished && <BrandLogo className="catalogue-imprint" decorative />}
    </div>
  );
}
