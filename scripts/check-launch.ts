// Lists everything that still has to be confirmed before launch.
import { existsSync } from "node:fs";
import { projects } from "../content/projects.ts";
import { pricingApproved, tiers } from "../content/services.ts";
import { site } from "../content/site.ts";
import { team } from "../content/team.ts";

for (const f of [".env.local", ".env"]) if (existsSync(f)) process.loadEnvFile(f);

const missing: string[] = [];
for (const key of ["phone", "email", "address", "openingHours", "story", "foundedBy", "basedIn"] as const) {
  if (!site[key]) missing.push(`content/site.ts: ${key}`);
}
for (const s of site.socials) if (!s.url) missing.push(`content/site.ts: ${s.name} link`);
team.forEach((m, i) => {
  for (const key of ["name", "role", "bio", "photo"] as const) if (!m[key]) missing.push(`content/team.ts: person ${i + 1} ${key}`);
});
for (const p of projects) if (p.sample) missing.push(`content/projects.ts: "${p.slug}" is a sample`);
for (const t of tiers) if (!t.price) missing.push(`content/services.ts: ${t.name} price`);
if (!pricingApproved) missing.push("content/services.ts: pricingApproved is false");

const groups: Record<string, string[]> = {
  "Site address": ["NEXT_PUBLIC_SITE_URL"],
  WhatsApp: ["NEXT_PUBLIC_WHATSAPP_NUMBER"],
  Calendly: ["NEXT_PUBLIC_CALENDLY_URL"],
  "Google Analytics": ["NEXT_PUBLIC_GA4_ID"],
  "Meta Pixel": ["NEXT_PUBLIC_META_PIXEL_ID"],
  "Email notifications": ["RESEND_API_KEY", "INQUIRY_FROM_EMAIL", "INQUIRY_TO_EMAIL"],
  "Inquiry storage": ["KV_REST_API_URL", "KV_REST_API_TOKEN"],
  "Admin dashboard": ["ADMIN_PASSWORD", "ADMIN_SESSION_SECRET"],
};

console.log(`\nContent still to confirm (${missing.length})`);
for (const m of missing) console.log(`  - ${m}`);
console.log("\nIntegrations in this environment");
for (const [name, keys] of Object.entries(groups)) {
  const unset = keys.filter((k) => !process.env[k]);
  console.log(`  ${unset.length ? "off" : "on "}  ${name}${unset.length ? `  (set ${unset.join(", ")})` : ""}`);
}
process.exitCode = missing.length ? 1 : 0;
