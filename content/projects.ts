import type { Confirmed } from "./site.ts";

export const categories = [
  "Brand identity",
  "Website development",
  "Social media",
  "Digital advertising",
  "Video and creative",
  "Marketing strategy",
] as const;

export type Category = (typeof categories)[number];
export type ArtVariant = "cross" | "rings" | "columns" | "waves" | "fan" | "steps";

// `sample: true` labels the project as a sample everywhere and keeps its page out of search engines.
// For a genuine project: fill in every field, add images to /public/work, set sample to false.
export type Project = {
  slug: string;
  sample: boolean;
  featured: boolean;
  title: string;
  category: Category;
  art: ArtVariant; // artwork shown until a real cover image is set
  cover: Confirmed; // e.g. "/work/project-name/cover.jpg"
  client: Confirmed;
  overview: Confirmed;
  challenge: Confirmed;
  solution: Confirmed;
  deliverables: string[];
  results: Confirmed; // only figures the client has confirmed
  gallery: { src: string; alt: string }[];
};

const sample = (slug: string, title: string, category: Category, art: ArtVariant, featured = false): Project => ({
  slug, title, category, art, featured,
  sample: true,
  cover: null, client: null, overview: null, challenge: null, solution: null,
  deliverables: [], results: null, gallery: [],
});

export const projects: Project[] = [
  sample("sample-brand-identity", "Brand identity project", "Brand identity", "cross", true),
  sample("sample-website", "Website project", "Website development", "columns", true),
  sample("sample-social-campaign", "Social media campaign", "Social media", "rings", true),
  sample("sample-advertising-campaign", "Digital advertising campaign", "Digital advertising", "fan"),
  sample("sample-video-production", "Video production", "Video and creative", "waves"),
  sample("sample-marketing-strategy", "Marketing strategy project", "Marketing strategy", "steps"),
];
