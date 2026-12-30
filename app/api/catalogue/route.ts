import { getPublicCatalogue, featuredProducts } from "@/lib/catalogue-server";
import { searchableProducts } from "@/lib/catalog";
import { failure } from "@/lib/request";

export async function GET(request: Request) {
  try {
    const query = new URL(request.url).searchParams.get("q")?.trim().slice(0, 120) ?? "";
    const catalogue = (await getPublicCatalogue()).filter((product) => product.active);
    const found = query ? searchableProducts(catalogue, query) : featuredProducts(catalogue);
    return Response.json({ count: found.length, products: found.slice(0, 8).map(({ slug, name, hindi, images }) => ({ slug, name, hindi, photo: images[0] })) },
      { headers: { "Cache-Control": "no-store" } });
  } catch {
    return failure("Search is temporarily unavailable.", 503);
  }
}
