import { isAdmin } from "@/lib/admin-session";
import { revalidatePath } from "next/cache";
import { updateCatalogueProduct } from "@/lib/catalogue-server";
import { databaseOrNull } from "@/lib/database";
import { failure, jsonInput, sameOrigin } from "@/lib/request";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!sameOrigin(request) || !(await isAdmin())) return failure("Sign in to edit the catalogue.", 403);
  const db = databaseOrNull();
  if (!db) return failure("The catalogue database is unavailable.", 503);
  try {
    const { id } = await params;
    const result = await updateCatalogueProduct(db, id, await jsonInput(request, 10000));
    if (result.status === 200) {
      revalidatePath("/");
      revalidatePath("/sitemap.xml");
    }
    return Response.json(result, { status: result.status, headers: { "Cache-Control": "no-store" } });
  } catch {
    return failure("We couldn’t save the change. Please try again.", 503);
  }
}
