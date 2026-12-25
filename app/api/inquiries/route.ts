import { NextResponse } from "next/server";
import { clientIp } from "@/lib/client-ip";
import { parseInquiry, type Inquiry } from "@/lib/inquiry";
import { emailConfigured, sendNotification } from "@/lib/notify";
import { saveInquiry, storageConfigured, withinLimit } from "@/lib/store";

const fail = (status: number, message: string, errors?: object) =>
  NextResponse.json({ message, errors }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return fail(403, "This request was blocked.");

  const raw = await request.text();
  if (raw.length > 20_000) return fail(413, "Your message is too long.");

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return fail(400, "We could not read that request.");
  }

  const parsed = parseInquiry(body);
  if ("errors" in parsed) return fail(422, "Please check the highlighted fields.", parsed.errors);

  // Spam checks: a field people never see, and a form completed faster than anyone can type.
  // The wording lets a real person caught by mistake try again.
  if (body.website || !(Number(body.elapsed) >= 3000)) {
    return fail(400, "That was sent unusually quickly, so it was not accepted. Please wait a moment and submit again.");
  }

  if (!storageConfigured && !emailConfigured) {
    return fail(503, "This form is not connected yet, so your inquiry was not sent.");
  }

  if (!(await withinLimit(`inquiry:${clientIp(request.headers)}`, 5, 3600))) {
    return fail(429, "You have sent several inquiries already. Please try again in an hour.");
  }

  const inquiry: Inquiry = {
    ...parsed.data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "New",
  };

  const jobs: Promise<unknown>[] = [];
  if (storageConfigured) jobs.push(saveInquiry(inquiry));
  if (emailConfigured) jobs.push(sendNotification(inquiry));
  const results = await Promise.allSettled(jobs);
  for (const r of results) if (r.status === "rejected") console.error("Inquiry delivery failed", r.reason);

  // Only confirm when at least one route really delivered it.
  if (!results.some((r) => r.status === "fulfilled")) {
    return fail(502, "Something went wrong on our side and your inquiry was not sent. Please try again.");
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
