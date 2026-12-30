import { cookies } from "next/headers";
import { adminConfigured, adminCookie, adminSessionSeconds, correctPassword, issueAdminSession } from "@/lib/admin-session";
import { attempt, databaseOrNull } from "@/lib/database";
import { failure, jsonInput, requestBucket, sameOrigin } from "@/lib/request";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return failure("Sign in from the admin page.", 403);
  const db = databaseOrNull();
  if (!db || !adminConfigured()) return failure("Admin access has not been configured.", 503);
  const parsed = await jsonInput(request, 1600) as { password?: unknown } | null;
  if (typeof parsed?.password !== "string" || !parsed.password || parsed.password.length > 512) return failure("Enter the admin password.", 400);
  try {
    if (!(await attempt(db, requestBucket(request, "signin"), 15, 8))) return failure("Too many sign-in attempts. Try again in 15 minutes.", 429);
    if (!correctPassword(parsed.password)) return failure("That password didn’t match.", 401);
    const store = await cookies();
    store.set(adminCookie, issueAdminSession(), { httpOnly: true, secure: new URL(request.url).protocol === "https:" || Boolean(process.env.VERCEL), sameSite: "strict", path: "/", maxAge: adminSessionSeconds });
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return failure("Sign-in is temporarily unavailable.", 503);
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return failure("Sign out from the admin page.", 403);
  (await cookies()).delete(adminCookie);
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
