import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { publicEnv } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/vision-mission", "/services", "/work", "/team", "/contact", "/privacy"];
  const work = projects.filter((p) => !p.sample).map((p) => `/work/${p.slug}`);
  return [...pages, ...work].map((path) => ({ url: `${publicEnv.siteUrl}${path}` }));
}
