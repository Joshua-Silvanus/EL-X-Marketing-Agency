// Vercel sets x-real-ip itself, so visitors cannot spoof it there.
export const clientIp = (h: Headers) =>
  h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
