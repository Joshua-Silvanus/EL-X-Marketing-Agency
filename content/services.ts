import type { Confirmed } from "./site.ts";

export type Service = {
  slug: string;
  title: string;
  group: "Position" | "Reach" | "Build";
  description: string;
  deliverables: string[];
  benefit: string;
  idealFor: string;
  pricing: string; // how the service is charged, not how much
};

export const groups: { name: Service["group"]; line: string }[] = [
  { name: "Position", line: "Decide what you stand for and who you are for." },
  { name: "Reach", line: "Get in front of those people, and stay there." },
  { name: "Build", line: "Make the things they will see, use and share." },
];

export const services: Service[] = [
  {
    slug: "marketing-strategy", title: "Marketing Strategy & Business Consulting", group: "Position",
    description: "A clear view of your market, your best customers and where the next stage of growth should come from, written as a plan your team can act on.",
    deliverables: ["Market and competitor review", "Customer segments and positioning", "Channel plan and budget split", "Targets and a reporting framework"],
    benefit: "You stop funding activity that has no job to do.",
    idealFor: "Founders and leadership teams facing a launch, a new market or stalled growth.",
    pricing: "Fixed project fee, or monthly advisory",
  },
  {
    slug: "brand-identity", title: "Brand Identity & Strategy", group: "Position",
    description: "The name, voice, look and reasoning behind a brand, built so it holds together on a phone screen, a proposal and a shopfront.",
    deliverables: ["Brand positioning and messaging", "Logo and visual identity", "Tone of voice", "Brand guidelines"],
    benefit: "Customers recognise you sooner and understand you faster.",
    idealFor: "New businesses, and established ones that have outgrown how they look.",
    pricing: "Fixed project fee",
  },
  {
    slug: "graphic-design", title: "Graphic Design & Creative Direction", group: "Position",
    description: "Campaign concepts and everyday design led by one creative direction, so every piece looks like it came from the same company.",
    deliverables: ["Campaign concepts", "Social and advertising artwork", "Presentations and print", "Reusable templates"],
    benefit: "Consistent quality without briefing a new designer each time.",
    idealFor: "Teams that need regular design work and one standard to hold it to.",
    pricing: "Per project, or a monthly allowance",
  },
  {
    slug: "digital-advertising", title: "Digital Marketing & Advertising", group: "Reach",
    description: "Paid campaigns across search and social, planned around what a customer is worth to you and adjusted as the numbers come in.",
    deliverables: ["Campaign plan and audiences", "Ad creative and copy", "Conversion tracking", "Performance reporting"],
    benefit: "You can see what each enquiry costs and decide what to spend next.",
    idealFor: "Businesses with an offer that sells and room to take on more customers.",
    pricing: "Monthly management fee, with ad spend paid separately",
  },
  {
    slug: "social-media", title: "Social Media Management", group: "Reach",
    description: "A planned presence on the channels your customers actually use, from content calendar to replies.",
    deliverables: ["Channel strategy", "Monthly content calendar", "Design, captions and publishing", "Community replies and reporting"],
    benefit: "Your channels stay active and on-brand while you run the business.",
    idealFor: "Businesses whose customers check their social pages before they buy.",
    pricing: "Monthly retainer",
  },
  {
    slug: "seo", title: "Search Engine Optimisation (SEO)", group: "Reach",
    description: "Technical fixes, useful content and local visibility, so people already searching for what you sell can find you.",
    deliverables: ["Technical site audit", "Keyword and topic plan", "On-page improvements", "Local search setup"],
    benefit: "Visits that keep arriving without paying for every click.",
    idealFor: "Businesses that customers look for by need, service or location.",
    pricing: "One-off audit, then a monthly retainer",
  },
  {
    slug: "email-leads", title: "Email Marketing & Lead Generation", group: "Reach",
    description: "Landing pages, sign-ups and follow-up emails that turn interest into conversations your sales team can have.",
    deliverables: ["Lead capture pages and forms", "Welcome and follow-up sequences", "Newsletter design", "List segmentation"],
    benefit: "Fewer enquiries go quiet because nobody followed up.",
    idealFor: "Businesses with a longer sales cycle or repeat customers.",
    pricing: "Setup fee, then a monthly retainer",
  },
  {
    slug: "web-design", title: "Website Design & Development", group: "Build",
    description: "Fast, accessible websites designed around the one thing a visitor needs to do next.",
    deliverables: ["Page structure and copy direction", "Responsive design", "Development and launch", "Analytics setup and handover"],
    benefit: "A site that explains your business well and makes contact easy.",
    idealFor: "Businesses launching, rebranding or losing visitors on a dated site.",
    pricing: "Fixed project fee, with optional care plan",
  },
  {
    slug: "content-video", title: "Content Creation & Video Production", group: "Build",
    description: "Film, photography and written content planned as a set, so one production day supplies weeks of material.",
    deliverables: ["Concept and script", "Filming and photography", "Editing for each platform", "Articles and captions"],
    benefit: "People see the product, the place and the team before they get in touch.",
    idealFor: "Businesses that are easier to show than to describe.",
    pricing: "Per production, or a monthly content package",
  },
  {
    slug: "ai-marketing", title: "AI-Powered Marketing Solutions", group: "Build",
    description: "Practical uses of AI in research, content workflows, customer replies and reporting, with a person approving what goes out.",
    deliverables: ["Workflow review", "Assistant and automation setup", "Content and reporting workflows", "Team training and usage rules"],
    benefit: "Routine work takes less time, and judgement stays with your team.",
    idealFor: "Small teams with more marketing to do than hours to do it.",
    pricing: "Setup fee, then optional support",
  },
];

// Draft packages. Set `price` (e.g. "€000 per month") when a figure is proposed: it shows as a draft.
// Set pricingApproved to true only once the company has approved every price.
export const pricingApproved = false;

export const tiers: { name: string; price: Confirmed; summary: string; includes: string[] }[] = [
  {
    name: "Starter", price: null,
    summary: "For a new or small business putting its marketing on a proper footing.",
    includes: ["One core service", "Initial strategy session", "Monthly plan", "Monthly report"],
  },
  {
    name: "Growth", price: null,
    summary: "For a business with demand to build on and several channels to coordinate.",
    includes: ["Up to three services working together", "Quarterly strategy review", "Campaign creative", "Report and review call each month"],
  },
  {
    name: "Enterprise", price: null,
    summary: "For an established organisation that needs a full marketing partner.",
    includes: ["Any combination of services", "Strategy and consulting included", "Custom reporting", "Scope and service levels set by contract"],
  },
];
