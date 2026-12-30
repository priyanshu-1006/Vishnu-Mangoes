import { attempt, databaseOrNull } from "@/lib/database";
import { findOrder, parseOrder, saveOrder } from "@/lib/orders";
import { failure, jsonInput, requestBucket, sameOrigin } from "@/lib/request";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return failure("Open the cart on the storefront to continue.", 403);
  const draft = parseOrder(await jsonInput(request, 14000));
  if (!draft) return failure("Enter your name and review the quantities in your cart.", 400);
  const db = databaseOrNull();
  if (!db) return failure("Order enquiries are temporarily unavailable. Please try again later.", 503);
  try {
    const existing = await findOrder(db, draft);
    if (existing) return Response.json(existing, { status: existing.status, headers: { "Cache-Control": "no-store" } });
    if (!(await attempt(db, requestBucket(request, "checkout"), 10, 25))) return failure("Too many enquiries. Please try again in a few minutes.", 429);
    const result = await saveOrder(db, draft);
    return Response.json(result, { status: result.status, headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("Could not save a WhatsApp order.");
    return failure("We couldn’t save your enquiry. Your cart is still available. Please try again.", 503);
  }
}
