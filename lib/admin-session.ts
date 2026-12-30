import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const adminCookie = "vm-admin";
export const adminSessionSeconds = 60 * 60 * 8;

export function adminConfigured() {
  return (process.env.ADMIN_PASSWORD?.length ?? 0) >= 16 && (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32;
}

export function correctPassword(input: string) {
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return adminConfigured() && timingSafeEqual(hash(input), hash(process.env.ADMIN_PASSWORD!));
}

function signature(payload: string) {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET!).update(`${payload}:${process.env.ADMIN_PASSWORD}`).digest("base64url");
}

export function issueAdminSession() {
  const expires = Math.floor(Date.now() / 1000) + adminSessionSeconds;
  const payload = `${expires}.${randomBytes(24).toString("base64url")}`;
  return `${payload}.${signature(payload)}`;
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const value = (await cookies()).get(adminCookie)?.value;
  if (!value || !/^\d{10,13}\.[\w-]{32}\.[\w-]{43}$/.test(value)) return false;
  const [expires, nonce, mac] = value.split(".");
  if (Number(expires) <= Math.floor(Date.now() / 1000)) return false;
  return timingSafeEqual(Buffer.from(mac), Buffer.from(signature(`${expires}.${nonce}`)));
}
