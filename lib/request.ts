import { createHash } from "node:crypto";
import { isIP } from "node:net";

export function isSecureRequest(request: Request) {
  return Boolean(process.env.VERCEL) || process.env.RENDER === "true" || new URL(request.url).protocol === "https:";
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const candidate = new URL(origin);
    const target = new URL(request.url);
    const host = request.headers.get("host") ?? target.host;
    const protocol = isSecureRequest(request) ? "https:" : target.protocol;
    return candidate.origin === new URL(`${protocol}//${host}`).origin;
  } catch {
    return false;
  }
}

export async function jsonInput(request: Request, limit: number): Promise<unknown> {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json") || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export function failure(error: string, status: number) {
  return Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}

export function requestBucket(request: Request, action: string) {
  let source = "local";
  if (process.env.VERCEL || process.env.RENDER === "true") {
    const visitor = process.env.VERCEL
      ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()
      : request.headers.get("cf-connecting-ip")?.trim();
    source = visitor && isIP(visitor) ? visitor : "unknown";
  }
  const key = createHash("sha256").update(`${process.env.ADMIN_SESSION_SECRET ?? ""}:${source}`).digest("hex");
  return `${action}:${key}`;
}
