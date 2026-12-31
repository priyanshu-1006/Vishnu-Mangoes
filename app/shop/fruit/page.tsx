import { ShopLanding, shopMetadata, type ShopPageProps } from "../shop-landing";

export function generateMetadata({ searchParams }: ShopPageProps) {
  return shopMetadata(searchParams, "fruit");
}

export default function FruitCollection(props: ShopPageProps) {
  return <ShopLanding {...props} collection="fruit" />;
}
