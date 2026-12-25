import type { Metadata } from "next";

export const pageMeta = (title: string, description: string, path: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | EL-X Marketing`, description, url: path, type: "website", siteName: "EL-X Marketing" },
});
