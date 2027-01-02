import type { Photo } from "./catalog";

const folder = "/images/products/alphonso-packaging";

export const alphonsoPackaging = [
  { src: `${folder}/open-box.webp`, small: `${folder}/open-box-640.webp`, alt: "Open Alphonso box with mangoes arranged in rows", width: 1120, height: 504, caption: "Inside an open Alphonso box" },
  { src: `${folder}/stacked-cartons.webp`, alt: "Stack of yellow Alphonso cartons", width: 504, height: 1120, caption: "Packed Alphonso cartons" },
  { src: `${folder}/strapped-boxes.webp`, alt: "Yellow Alphonso boxes with green straps beside fresh mangoes", width: 504, height: 1120, caption: "Boxes secured with straps" },
  { src: `${folder}/box-dividers.webp`, small: `${folder}/box-dividers-640.webp`, alt: "Alphonso mangoes separated by yellow dividers in a box", width: 697, height: 1120, caption: "Protective dividers between mangoes" },
] satisfies readonly (Photo & { caption: string })[];
