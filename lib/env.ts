// One place to see which integrations are switched on.
const read = (value: string | undefined) => value?.trim() || null;

const digits = read(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.replace(/\D/g, "") || null;
const calendly = read(process.env.NEXT_PUBLIC_CALENDLY_URL);
const ga4 = read(process.env.NEXT_PUBLIC_GA4_ID);
const pixel = read(process.env.NEXT_PUBLIC_META_PIXEL_ID);

export const publicEnv = {
  siteUrl: (
    read(process.env.NEXT_PUBLIC_SITE_URL) ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
  ).replace(/\/$/, ""),
  whatsappUrl: digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent("Hello EL-X Marketing, I would like to discuss a project.")}`
    : null,
  // Malformed values are ignored, so they can never reach a script tag or iframe.
  calendlyUrl: calendly?.startsWith("https://calendly.com/") ? calendly : null,
  ga4Id: ga4 && /^G-[A-Z0-9]+$/.test(ga4) ? ga4 : null,
  metaPixelId: pixel && /^\d+$/.test(pixel) ? pixel : null,
};
