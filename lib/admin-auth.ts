import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// O singură parolă (secretul ADMIN_PASSWORD) și un cookie semnat cu ea.
// Schimbarea parolei închide automat toate sesiunile.

export const SESSION_COOKIE = "rd_admin";
export const SESSION_SECONDS = 60 * 60 * 24 * 30;

// Protecția la ghicire e lungimea parolei, deci una scurtă e refuzată.
const password = () => {
  const value = process.env.ADMIN_PASSWORD ?? "";
  return value.length >= 20 ? value : null;
};

export const adminConfigured = () =>
  Boolean(password() && process.env.GITHUB_TOKEN && process.env.GITHUB_REPO);

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

const sign = (expires: string, key: string) =>
  createHmac("sha256", key).update(`admin-session:${expires}`).digest("base64url");

export function checkPassword(candidate: unknown): boolean {
  const key = password();
  return Boolean(key) && typeof candidate === "string" && same(candidate, key!);
}

export function createSession(now = Date.now()): string {
  const key = password();
  if (!key) throw new Error("ADMIN_PASSWORD lipsește sau e prea scurtă");
  const expires = String(now + SESSION_SECONDS * 1000);
  return `${expires}.${sign(expires, key)}`;
}

export function validSession(token: string | undefined, now = Date.now()): boolean {
  const key = password();
  const [expires, signature] = token?.split(".") ?? [];
  if (!key || !expires || !signature) return false;
  return same(signature, sign(expires, key)) && Number(expires) > now;
}
