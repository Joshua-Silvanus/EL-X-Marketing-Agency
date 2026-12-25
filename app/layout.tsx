import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Consent } from "@/components/consent";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/content/site";
import { publicEnv } from "@/lib/env";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.siteUrl),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0b0b0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: publicEnv.siteUrl,
    description: site.description,
    telephone: site.phone ?? undefined,
    email: site.email ?? undefined,
    address: site.address ?? undefined,
    sameAs: site.socials.flatMap((s) => s.url ?? []),
  };
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {(publicEnv.ga4Id || publicEnv.metaPixelId) && <Consent ga4Id={publicEnv.ga4Id} pixelId={publicEnv.metaPixelId} />}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
