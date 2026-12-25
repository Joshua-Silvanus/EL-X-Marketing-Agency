import "server-only";
import type { Inquiry } from "./inquiry.ts";

const key = process.env.RESEND_API_KEY;
const from = process.env.INQUIRY_FROM_EMAIL;
const to = process.env.INQUIRY_TO_EMAIL;

export const emailConfigured = Boolean(key && from && to);

export async function sendNotification(i: Inquiry) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: i.email,
      subject: `New inquiry: ${i.service} (${i.name})`,
      text: [
        `Name: ${i.name}`,
        `Company: ${i.company || "-"}`,
        `Email: ${i.email}`,
        `Phone: ${i.phone || "-"}`,
        `Service: ${i.service}`,
        `Budget: ${i.budget}`,
        "",
        i.message,
      ].join("\n"),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Email service returned ${res.status}`);
}
