import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_HOURS = 8;

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

// The password is part of the signing key, so changing it signs everyone out.
const sign = (expires: string, secret: string, password: string) =>
  createHmac("sha256", `${secret}:${password}`).update(`admin:${expires}`).digest("hex");

export function createToken(secret: string, password: string, now = Date.now()) {
  const expires = String(now + SESSION_HOURS * 3600_000);
  return `${expires}.${sign(expires, secret, password)}`;
}

export function verifyToken(token: string | undefined, secret: string, password: string, now = Date.now()) {
  const [expires, signature] = token?.split(".") ?? [];
  if (!expires || !signature || !same(signature, sign(expires, secret, password))) return false;
  return Number(expires) > now;
}

export const passwordMatches = same;
