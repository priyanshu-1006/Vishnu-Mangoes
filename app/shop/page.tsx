import { ShopLanding, shopMetadata, type ShopPageProps } from "./shop-landing";

export function generateMetadata({ searchParams }: ShopPageProps) {
  return shopMetadata(searchParams);
}

export default function ShopPage(props: ShopPageProps) {
  return <ShopLanding {...props} />;
}
