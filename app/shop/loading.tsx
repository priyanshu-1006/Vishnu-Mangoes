import { CatalogueSkeleton } from "@/components/skeleton";
import { CatalogueBanner } from "./catalogue-banner";

export default function LoadingCatalogue() {
  return <><CatalogueBanner /><CatalogueSkeleton /></>;
}
