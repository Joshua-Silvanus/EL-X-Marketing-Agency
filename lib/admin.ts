import "server-only";
import { cookies } from "next/headers";
import { createToken, passwordMatches, SESSION_HOURS, verifyToken } from "./session.ts";

const password = process.env.ADMIN_PASSWORD ?? "";
const secret = process.env.ADMIN_SESSION_SECRET ?? "";
const COOKIE = "elx_admin";

export const adminConfigured = password.length >= 12 && secret.length >= 32;

export async function isAdmin() {
  return adminConfigured && verifyToken((await cookies()).get(COOKIE)?.value, secret, password);
}

export async function signIn(attempt: string) {
  if (!adminConfigured || !passwordMatches(attempt, password)) return false;
  (await cookies()).set(COOKIE, createToken(secret, password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_HOURS * 3600,
  });
  return true;
}

export async function signOut() {
  (await cookies()).set(COOKIE, "", { path: "/admin", maxAge: 0 });
}
