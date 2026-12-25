import "server-only";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Inquiry, Status } from "./inquiry.ts";

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const hasRedis = Boolean(url && token);

// `npm run dev` keeps inquiries in .data/ so the form can be tried without an account.
const useFile = !hasRedis && process.env.NODE_ENV === "development";

export const storageConfigured = hasRedis || useFile;

async function redis<T>(...command: (string | number)[]): Promise<T> {
  const res = await fetch(url!, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Inquiry storage returned ${res.status}`);
  return ((await res.json()) as { result: T }).result;
}

const file = path.join(process.cwd(), ".data", "inquiries.json");

async function readLocal(): Promise<Inquiry[]> {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function writeLocal(items: Inquiry[]) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(items, null, 2));
}

// Status lives in its own hash, so changing it never rewrites the inquiry itself.
const ITEMS = "elx:inquiries";
const STATUS = "elx:inquiry-status";

export async function saveInquiry(inquiry: Inquiry) {
  if (useFile) return writeLocal([inquiry, ...(await readLocal())]);
  await redis("HSET", ITEMS, inquiry.id, JSON.stringify(inquiry));
}

export async function listInquiries(): Promise<Inquiry[]> {
  if (useFile) return readLocal();
  const [items, flat] = await Promise.all([
    redis<string[]>("HVALS", ITEMS),
    redis<string[]>("HGETALL", STATUS),
  ]);
  const status = new Map<string, Status>();
  for (let i = 0; i < flat.length; i += 2) status.set(flat[i], flat[i + 1] as Status);
  return items
    .map((raw) => JSON.parse(raw) as Inquiry)
    .map((item) => ({ ...item, status: status.get(item.id) ?? item.status }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function setInquiryStatus(id: string, status: Status) {
  if (useFile) return writeLocal((await readLocal()).map((i) => (i.id === id ? { ...i, status } : i)));
  if (await redis<number>("HEXISTS", ITEMS, id)) await redis("HSET", STATUS, id, status);
}

export async function deleteInquiry(id: string) {
  if (useFile) return writeLocal((await readLocal()).filter((i) => i.id !== id));
  await redis("HDEL", ITEMS, id);
  await redis("HDEL", STATUS, id);
}

const memory = new Map<string, { count: number; resetAt: number }>();

/** True while `key` has been used at most `limit` times in the current window. */
export async function withinLimit(key: string, limit: number, seconds: number): Promise<boolean> {
  if (hasRedis) {
    try {
      const k = `elx:limit:${key}`;
      const count = await redis<number>("INCR", k);
      if (count === 1) await redis("EXPIRE", k, seconds);
      return count <= limit;
    } catch (error) {
      console.error("Rate limit storage failed, using memory instead", error);
    }
  }
  const now = Date.now();
  if (memory.size > 5000) for (const [k, v] of memory) if (v.resetAt < now) memory.delete(k);
  const entry = memory.get(key);
  if (!entry || entry.resetAt < now) {
    memory.set(key, { count: 1, resetAt: now + seconds * 1000 });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}
