import { ShopLanding, shopMetadata, type ShopPageProps } from "../shop-landing";

export function generateMetadata({ searchParams }: ShopPageProps) {
  return shopMetadata(searchParams, "mangoes");
}

export default function MangoesCollection(props: ShopPageProps) {
  return <ShopLanding {...props} collection="mangoes" />;
}
